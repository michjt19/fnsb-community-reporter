'use server';

import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/service';
import { sendStatusUpdate } from '@/lib/resend/send';

interface UpdatePayload {
  issueId: string;
  referenceNumber: string;
  newStatus: string;
  adminNote?: string;
  submitterEmail: string;
  submitterName: string;
}

export async function updateIssueStatus(
  payload: UpdatePayload
): Promise<{ error?: string }> {
  // Verify admin
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single();

  if (!profile?.is_admin) return { error: 'Not authorized' };

  const ALLOWED_STATUSES = ['submitted', 'in_progress', 'resolved'];
  if (!ALLOWED_STATUSES.includes(payload.newStatus)) {
    return { error: 'Invalid status value' };
  }

  // Update issue
  const serviceClient = createServiceClient();
  const { error: updateError } = await serviceClient
    .from('issues')
    .update({
      status: payload.newStatus,
      ...(payload.adminNote !== undefined ? { admin_notes: payload.adminNote } : {}),
    })
    .eq('id', payload.issueId);

  if (updateError) return { error: 'Failed to update issue' };

  // Send status update email (non-fatal)
  try {
    await sendStatusUpdate({
      referenceNumber: payload.referenceNumber,
      newStatus: payload.newStatus,
      adminNote: payload.adminNote,
      submitterEmail: payload.submitterEmail,
      submitterName: payload.submitterName,
    });
  } catch (e) {
    console.error('Status update email failed (non-fatal):', e);
  }

  return {};
}

export async function saveDepartments(
  departments: Array<{
    id: string;
    name: string;
    email: string;
    category: string;
    subcategory: string;
    jurisdiction: string;
  }>
): Promise<{ error?: string }> {
  // Verify admin
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not authenticated' };

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single();

  if (!profile?.is_admin) return { error: 'Not authorized' };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  for (const dep of departments) {
    if (dep.email && !EMAIL_REGEX.test(dep.email)) {
      return { error: `Invalid email format for department: ${dep.name}` };
    }
  }

  const serviceClient = createServiceClient();

  // Delete all existing and re-insert (simple replace approach)
  // New rows have IDs starting with "new_", existing rows have UUIDs
  const existing = departments.filter(d => !d.id.startsWith('new_'));
  const newRows = departments.filter(d => d.id.startsWith('new_'));

  // Get current IDs in DB
  const { data: currentRows } = await serviceClient.from('departments').select('id');
  const currentIds = new Set((currentRows ?? []).map(r => r.id));
  const keepIds = new Set(existing.map(d => d.id));
  const toDelete = [...currentIds].filter(id => !keepIds.has(id));

  // Delete removed rows
  if (toDelete.length > 0) {
    await serviceClient.from('departments').delete().in('id', toDelete);
  }

  // Update existing rows
  for (const dep of existing) {
    await serviceClient.from('departments').update({
      name: dep.name,
      email: dep.email,
      category: dep.category,
      subcategory: dep.subcategory,
      jurisdiction: dep.jurisdiction,
    }).eq('id', dep.id);
  }

  // Insert new rows
  if (newRows.length > 0) {
    const { error } = await serviceClient.from('departments').insert(
      newRows.map(({ id: _id, ...rest }) => rest)
    );
    if (error) return { error: 'Failed to insert new departments' };
  }

  return {};
}
