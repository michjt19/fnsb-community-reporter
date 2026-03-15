import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import StatusBadge from '@/components/ui/StatusBadge';
import ReferenceChip from '@/components/ui/ReferenceChip';
import SignOutButton from '@/components/ui/SignOutButton';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/sign-in');

  const { data: issues } = await supabase
    .from('issues')
    .select('id, reference_number, category, subcategory, status, location_address, created_at, updated_at, routed_to')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-primary text-white px-4 py-5">
        <div className="max-w-3xl mx-auto flex items-start justify-between">
          <div>
            <p className="text-sm opacity-75 mb-1">FNSB Community Issue Reporter</p>
            <h1 className="text-2xl font-bold">My Reports</h1>
            <p className="text-sm opacity-80 mt-1">{user.email}</p>
          </div>
          <SignOutButton />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {!issues || issues.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">You haven&apos;t submitted any reports yet.</p>
            <Link
              href="/report"
              className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary/90"
            >
              Report an Issue
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {issues.map(issue => {
              const date = new Date(issue.created_at).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric',
                timeZone: 'America/Anchorage',
              });
              return (
                <Link
                  key={issue.id}
                  href={`/track/${issue.reference_number}`}
                  className="block bg-white rounded-lg border border-gray-200 p-4 hover:border-primary hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <ReferenceChip referenceNumber={issue.reference_number} />
                    <StatusBadge status={issue.status} />
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    {issue.category} — {issue.subcategory}
                  </p>
                  <p className="text-xs text-gray-500">{issue.location_address}</p>
                  <p className="text-xs text-gray-400 mt-1">Submitted {date} · {issue.routed_to}</p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
