'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import IssueCard from './IssueCard';
import FeedFilters from './FeedFilters';
import FeedMap from './FeedMap';

const CATEGORIES = ['Transportation', 'Utilities', 'Public Spaces', 'Safety', 'Environment'];
const STATUSES = ['submitted', 'in_progress', 'resolved'];
const PAGE_SIZE = 20;

interface Issue {
  id: string;
  reference_number: string;
  category: string;
  subcategory: string;
  description: string;
  location_address: string;
  location_lat: number | null;
  location_lng: number | null;
  status: string;
  routed_to: string;
  created_at: string;
  updated_at: string;
  photo_urls: string[];
}

interface Props {
  initialIssues: Issue[];
  initialCategory: string;
  initialStatus: string;
}

export default function FeedView({ initialIssues, initialCategory, initialStatus }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(initialIssues.length === PAGE_SIZE);
  const [showMap, setShowMap] = useState(false);

  const category = searchParams.get('category') ?? '';
  const status = searchParams.get('status') ?? '';

  function applyFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/feed?${params.toString()}`);
  }

  async function loadMore() {
    setLoadingMore(true);
    try {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (status) params.set('status', status);
      params.set('offset', String(issues.length));
      const res = await fetch(`/api/issues?${params.toString()}`);
      const data: Issue[] = await res.json();
      setIssues(prev => [...prev, ...data]);
      setHasMore(data.length === PAGE_SIZE);
    } catch {
      // silently fail
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div>
      {/* Filters + map toggle */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <FeedFilters
          categories={CATEGORIES}
          statuses={STATUSES}
          selectedCategory={category}
          selectedStatus={status}
          onCategoryChange={v => applyFilter('category', v)}
          onStatusChange={v => applyFilter('status', v)}
        />
        <button
          onClick={() => setShowMap(m => !m)}
          className="sm:ml-auto px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 shrink-0"
        >
          {showMap ? '☰ List view' : '🗺 Map view'}
        </button>
      </div>

      {/* Map or list */}
      {showMap ? (
        <FeedMap issues={issues} />
      ) : (
        <div className="space-y-4">
          {issues.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">No issues found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            issues.map(issue => (
              <IssueCard key={issue.id} issue={issue} />
            ))
          )}

          {hasMore && (
            <div className="text-center pt-4">
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="px-8 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
              >
                {loadingMore ? 'Loading...' : 'Load more'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
