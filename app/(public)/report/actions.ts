'use server';

import { createServiceClient } from '@/lib/supabase/service';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { isStateHighway } from '@/lib/routing/stateHighways';
import { lookupDepartment, lookupAlaskaDOT } from '@/lib/routing/lookup';
import { sendDepartmentNotification, sendCitizenConfirmation } from '@/lib/resend/send';

export async function submitIssue(
  formData: FormData
): Promise<{ referenceNumber?: string; error?: string }> {
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const category = formData.get('category') as string;
  const subcategory = formData.get('subcategory') as string;
  const description = formData.get('description') as string;
  const locationAddress = formData.get('locationAddress') as string;
  const locationLat = parseFloat(formData.get('locationLat') as string) || null;
  const locationLng = parseFloat(formData.get('locationLng') as string) || null;
  const submitterName = formData.get('submitterName') as string;
  const submitterEmail = formData.get('submitterEmail') as string;
  const submitterPhone = formData.get('submitterPhone') as string || null;

  // 1. Validate
  if (!category || !subcategory || !description || !locationAddress || !submitterName || !submitterEmail) {
    return { error: 'All required fields must be filled.' };
  }
  if (description.trim().length < 20) {
    return { error: 'Description must be at least 20 characters.' };
  }
  if (description.trim().length > 5000) {
    return { error: 'Description must be 5,000 characters or fewer.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submitterEmail)) {
    return { error: 'Invalid email address.' };
  }

  const supabase = createServiceClient();

  const authClient = await createServerClient();
  const { data: { user } } = await authClient.auth.getUser();
  const userId = user?.id ?? null;

  // 2. Detect state highway
  const isStateRoad = isStateHighway(locationAddress);

  // 3. Lookup department
  let department = isStateRoad
    ? await lookupAlaskaDOT()
    : await lookupDepartment(category, subcategory);

  if (!department) {
    // Fallback: try non-state lookup even if state road (department might not exist for DOT)
    department = await lookupDepartment(category, subcategory);
  }

  if (!department) {
    return { error: 'Could not determine the responsible department. Please try again.' };
  }

  // 4. Generate reference number
  const { data: refData, error: refError } = await supabase
    .rpc('generate_reference_number');
  if (refError || !refData) {
    return { error: 'Failed to generate reference number. Please try again.' };
  }
  const referenceNumber = refData as string;

  // 5. Insert issue
  const { data: issue, error: insertError } = await supabase
    .from('issues')
    .insert({
      reference_number: referenceNumber,
      category,
      subcategory,
      description: description.trim(),
      location_address: locationAddress,
      location_lat: locationLat,
      location_lng: locationLng,
      submitter_name: submitterName,
      submitter_email: submitterEmail,
      submitter_phone: submitterPhone,
      routed_to: department.name,
      routed_email: department.email,
      is_state_road: isStateRoad,
      status: 'submitted',
      user_id: userId,
    })
    .select('id')
    .single();

  if (insertError || !issue) {
    return { error: 'Failed to save your report. Please try again.' };
  }

  // 6. Upload photos
  const photoUrls: string[] = [];
  const photoFiles: File[] = [];
  for (let i = 0; i < 3; i++) {
    const file = formData.get(`photo_${i}`) as File | null;
    if (file && file.size > 0) photoFiles.push(file);
  }

  for (const file of photoFiles) {
    // Allowlist file types server-side — never trust browser-supplied type
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
    const ext = (file.name.split('.').pop() ?? '').toLowerCase();

    if (!ALLOWED_TYPES.includes(file.type) || !ALLOWED_EXTENSIONS.includes(ext)) {
      continue; // Skip disallowed file types silently
    }

    if (file.size > MAX_FILE_SIZE) continue;

    const path = `${issue.id}/${Date.now()}.${ext}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('issue-photos')
      .upload(path, file, { contentType: file.type });
    if (!uploadError && uploadData) {
      const { data: urlData } = supabase.storage.from('issue-photos').getPublicUrl(path);
      photoUrls.push(urlData.publicUrl);
    }
  }

  if (photoUrls.length > 0) {
    await supabase.from('issues').update({ photo_urls: photoUrls }).eq('id', issue.id);
  }

  // 7. Send emails (non-blocking — don't fail the submission if email fails)
  try {
    await Promise.all([
      sendDepartmentNotification({
        referenceNumber,
        category,
        subcategory,
        description: description.trim(),
        locationAddress,
        photoUrls,
        submitterName,
        submitterEmail,
        submitterPhone: submitterPhone ?? undefined,
        departmentEmail: department.email,
        departmentName: department.name,
      }),
      sendCitizenConfirmation({
        referenceNumber,
        category,
        subcategory,
        departmentName: department.name,
        submitterEmail,
        submitterName,
      }),
    ]);
  } catch (emailErr) {
    console.error('Email send error (non-fatal):', emailErr);
  }

  return { referenceNumber };
}
