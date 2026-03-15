import { createClient } from '@/lib/supabase/server';
import AdminPanel from '@/components/admin/AdminPanel';

export default async function AdminPage() {
  const supabase = await createClient();

  const [{ data: issues }, { data: departments }] = await Promise.all([
    supabase
      .from('issues')
      .select('id, reference_number, category, subcategory, description, location_address, location_lat, location_lng, photo_urls, submitter_name, submitter_email, submitter_phone, status, admin_notes, routed_to, routed_email, is_state_road, created_at, updated_at')
      .order('created_at', { ascending: false }),
    supabase
      .from('departments')
      .select('*')
      .order('category'),
  ]);

  return (
    <AdminPanel initialIssues={issues ?? []} initialDepartments={departments ?? []} />
  );
}
