import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import StatusBadge from '@/components/ui/StatusBadge';
import ReferenceChip from '@/components/ui/ReferenceChip';
import Nav from '@/components/ui/Nav';

interface Props {
  params: Promise<{ ref: string }>;
}

export default async function TrackPage({ params }: Props) {
  const { ref } = await params;
  const supabase = await createClient();

  const { data: issue } = await supabase
    .from('issues')
    .select('reference_number, category, subcategory, description, location_address, location_lat, location_lng, status, routed_to, created_at, updated_at')
    .eq('reference_number', ref.toUpperCase())
    .single();

  if (!issue) notFound();

  const createdDate = new Date(issue.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
    timeZone: 'America/Anchorage',
  });
  const updatedDate = new Date(issue.updated_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
    timeZone: 'America/Anchorage',
  });

  const mapsUrl = issue.location_lat && issue.location_lng
    ? `https://maps.google.com/?q=${issue.location_lat},${issue.location_lng}`
    : `https://maps.google.com/?q=${encodeURIComponent(issue.location_address)}`;

  return (
    <div className="min-h-screen bg-surface">
      <Nav />
      {/* Header */}
      <div className="bg-primary text-white px-4 py-5">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm opacity-75 mb-1">FNSB Community Issue Reporter</p>
          <h1 className="text-2xl font-bold">Issue Status</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* Reference + Status */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Reference Number</p>
            <ReferenceChip referenceNumber={issue.reference_number} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Status</p>
            <StatusBadge status={issue.status} />
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
          <Section label="Category" value={`${issue.category} — ${issue.subcategory}`} />
          <Section label="Routed to" value={issue.routed_to} />
          <Section label="Submitted" value={createdDate} />
          <Section label="Last updated" value={updatedDate} />
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Description</h2>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{issue.description}</p>
        </div>

        {/* Location */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Location</h2>
          <p className="text-sm text-gray-700 mb-3">{issue.location_address}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:underline"
          >
            View on Google Maps →
          </a>
        </div>

        {/* Footer note */}
        <p className="text-xs text-center text-gray-400 pb-4">
          This page updates automatically when the department changes your report status.
        </p>
      </div>
    </div>
  );
}

function Section({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-3 flex gap-4">
      <span className="text-sm font-medium text-gray-500 w-32 shrink-0">{label}</span>
      <span className="text-sm text-gray-900">{value}</span>
    </div>
  );
}
