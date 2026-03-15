'use client';
import StatusBadge from '@/components/ui/StatusBadge';
import StatusUpdater from './StatusUpdater';

interface Issue {
  id: string;
  reference_number: string;
  category: string;
  subcategory: string;
  description: string;
  location_address: string;
  location_lat: number | null;
  location_lng: number | null;
  photo_urls: string[];
  submitter_name: string;
  submitter_email: string;
  submitter_phone: string | null;
  status: string;
  admin_notes: string | null;
  routed_to: string;
  routed_email: string;
  is_state_road: boolean;
  created_at: string;
  updated_at: string;
}

interface Props {
  issue: Issue;
  onClose: () => void;
  onUpdated: (updated: Issue) => void;
}

export default function IssueDrawer({ issue, onClose, onUpdated }: Props) {
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(issue.location_address)}`;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-xl z-50 overflow-y-auto">
        {/* Drawer header */}
        <div className="sticky top-0 bg-primary text-white px-5 py-4 flex items-start justify-between">
          <div>
            <p className="text-xs opacity-75">{issue.reference_number}</p>
            <h2 className="text-lg font-semibold">{issue.category}</h2>
            <p className="text-sm opacity-80">{issue.subcategory}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white text-2xl leading-none mt-1">×</button>
        </div>

        <div className="p-5 space-y-6">
          {/* Status */}
          <div className="flex items-center gap-3">
            <StatusBadge status={issue.status} />
            {issue.is_state_road && (
              <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded px-2 py-0.5">State Road</span>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{issue.description}</p>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Location</h3>
            <p className="text-sm text-gray-700 mb-1">{issue.location_address}</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
              View on Google Maps →
            </a>
          </div>

          {/* Photos */}
          {issue.photo_urls?.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Photos</h3>
              <div className="flex gap-2 flex-wrap">
                {issue.photo_urls.map((url, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                    <img src={url} alt={`Photo ${i + 1}`} className="w-24 h-20 rounded-lg object-cover border border-gray-200 hover:opacity-90" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Submitter */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Submitter</h3>
            <div className="text-sm space-y-1">
              <p><span className="text-gray-500">Name:</span> {issue.submitter_name}</p>
              <p><span className="text-gray-500">Email:</span> <a href={`mailto:${issue.submitter_email}`} className="text-primary hover:underline">{issue.submitter_email}</a></p>
              {issue.submitter_phone && <p><span className="text-gray-500">Phone:</span> {issue.submitter_phone}</p>}
            </div>
          </div>

          {/* Routing */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Routing</h3>
            <div className="text-sm space-y-1">
              <p><span className="text-gray-500">Department:</span> {issue.routed_to}</p>
              <p><span className="text-gray-500">Email:</span> {issue.routed_email}</p>
            </div>
          </div>

          {/* Admin notes */}
          {issue.admin_notes && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Admin Notes</h3>
              <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{issue.admin_notes}</p>
            </div>
          )}

          {/* Status updater */}
          <StatusUpdater issue={issue} onUpdated={onUpdated} />
        </div>
      </div>
    </>
  );
}
