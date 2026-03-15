import { createServiceClient } from '@/lib/supabase/service';

export interface Department {
  name: string;
  email: string;
  category: string;
  subcategory: string;
  jurisdiction: 'borough' | 'state' | 'other';
}

export async function lookupDepartment(
  category: string,
  subcategory: string
): Promise<Department | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('departments')
    .select('*')
    .eq('category', category)
    .eq('subcategory', subcategory)
    .single();

  if (error || !data) return null;
  return data as Department;
}

export async function lookupAlaskaDOT(): Promise<Department | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('departments')
    .select('*')
    .eq('jurisdiction', 'state')
    .eq('category', 'Transportation')
    .single();

  if (error || !data) return null;
  return data as Department;
}
