import { createServiceClient } from '@/lib/supabase/service';
import AdminPanel from '@/components/admin/AdminPanel';

export default async function AdminPage() {
  const serviceClient = createServiceClient();

  const [{ data: issues }, { data: departments }] = await Promise.all([
    serviceClient
      .from('issues')
      .select('id, reference_number, category, subcategory, description, location_address, location_lat, location_lng, photo_urls, submitter_name, submitter_email, submitter_phone, status, admin_notes, routed_to, routed_email, is_state_road, created_at, updated_at')
      .order('created_at', { ascending: false }),
    serviceClient
      .from('departments')
      .select('*')
      .order('category'),
  ]);

  return (
    <AdminPanel initialIssues={issues ?? []} initialDepartments={departments ?? []} />
  );
}
