import Link from 'next/link';
import StatusBadge from '@/components/ui/StatusBadge';
import ReferenceChip from '@/components/ui/ReferenceChip';

interface Issue {
  id: string;
  reference_number: string;
  category: string;
  subcategory: string;
  description: string;
  location_address: string;
  status: string;
  routed_to: string;
  created_at: string;
  photo_urls: string[];
}

interface Props {
  issue: Issue;
}

export default function IssueCard({ issue }: Props) {
  const date = new Date(issue.created_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    timeZone: 'America/Anchorage',
  });

  const truncatedDescription = issue.description.length > 150
    ? issue.description.slice(0, 147) + '...'
    : issue.description;

  return (
    <Link
      href={`/track/${issue.reference_number}`}
      className="block bg-white rounded-lg border border-gray-200 p-4 hover:border-primary hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <ReferenceChip referenceNumber={issue.reference_number} />
          <p className="text-xs text-gray-500 mt-1">{date}</p>
        </div>
        <StatusBadge status={issue.status} />
      </div>

      <div className="mb-2">
        <span className="inline-block text-xs font-semibold text-primary bg-primary/10 rounded px-2 py-0.5 mr-2">
          {issue.category}
        </span>
        <span className="text-xs text-gray-500">{issue.subcategory}</span>
      </div>

      <p className="text-sm text-gray-700 mb-3 leading-relaxed">{truncatedDescription}</p>

      <div className="flex items-center gap-1 text-xs text-gray-400">
        <span>📍</span>
        <span className="truncate">{issue.location_address}</span>
      </div>

      {issue.photo_urls?.length > 0 && (
        <div className="mt-3 flex gap-2">
          {issue.photo_urls.slice(0, 2).map((url, i) => (
            <img
              key={i}
              src={url}
              alt=""
              className="w-16 h-12 rounded object-cover border border-gray-100"
            />
          ))}
          {issue.photo_urls.length > 2 && (
            <div className="w-16 h-12 rounded border border-gray-100 bg-gray-50 flex items-center justify-center text-xs text-gray-400">
              +{issue.photo_urls.length - 2}
            </div>
          )}
        </div>
      )}
    </Link>
  );
}
