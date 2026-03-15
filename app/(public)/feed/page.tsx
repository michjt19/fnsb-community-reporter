import { createClient } from '@/lib/supabase/server';
import { Suspense } from 'react';
import FeedView from '@/components/feed/FeedView';
import Nav from '@/components/ui/Nav';

interface Props {
  searchParams: Promise<{ category?: string; status?: string }>;
}

export default async function FeedPage({ searchParams }: Props) {
  const { category, status } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from('issues')
    .select('id, reference_number, category, subcategory, description, location_address, location_lat, location_lng, status, routed_to, created_at, updated_at, photo_urls')
    .order('created_at', { ascending: false })
    .limit(20);

  if (category) query = query.eq('category', category);
  if (status) query = query.eq('status', status);

  const { data: issues } = await query;

  return (
    <div className="min-h-screen bg-surface">
      <Nav />
      <div className="bg-primary text-white px-4 py-5">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm opacity-75 mb-1">Fairbanks North Star Borough</p>
          <h1 className="text-2xl font-bold">Community Issue Feed</h1>
          <p className="text-sm opacity-80 mt-1">Recent reports submitted by residents</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Suspense fallback={<div className="text-center py-8 text-gray-500">Loading feed...</div>}>
          <FeedView
            initialIssues={issues ?? []}
            initialCategory={category ?? ''}
            initialStatus={status ?? ''}
          />
        </Suspense>
      </div>
    </div>
  );
}
