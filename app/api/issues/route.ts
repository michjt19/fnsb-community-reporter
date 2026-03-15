import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') ?? '';
  const status = searchParams.get('status') ?? '';
  const offset = parseInt(searchParams.get('offset') ?? '0', 10);

  const supabase = await createClient();

  let query = supabase
    .from('issues')
    .select('id, reference_number, category, subcategory, description, location_address, location_lat, location_lng, status, routed_to, created_at, updated_at, photo_urls')
    .order('created_at', { ascending: false })
    .range(offset, offset + 19);

  if (category) query = query.eq('category', category);
  if (status) query = query.eq('status', status);

  const { data, error } = await query;

  if (error) return NextResponse.json([], { status: 500 });
  return NextResponse.json(data ?? []);
}
