import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import IssueCard from '@/components/feed/IssueCard';

export default async function HomePage() {
  const supabase = await createClient();

  const { data: recentIssues } = await supabase
    .from('issues')
    .select('id, reference_number, category, subcategory, description, location_address, status, routed_to, created_at, photo_urls')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation */}
      <nav className="bg-primary text-white px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <span className="font-bold text-sm sm:text-base">FNSB Community Reporter</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/feed" className="opacity-80 hover:opacity-100 transition-opacity">Feed</Link>
            <Link href="/dashboard" className="opacity-80 hover:opacity-100 transition-opacity">My Reports</Link>
            <Link
              href="/report"
              className="bg-accent text-primary font-semibold px-4 py-1.5 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Report Issue
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-primary text-white px-4 py-14 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-4">
            Fairbanks North Star Borough
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            Report a Community Issue in Fairbanks
          </h1>
          <p className="text-white/75 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Submit reports for potholes, broken streetlights, illegal dumping, and more.
            We route your report to the right department automatically.
          </p>
          <Link
            href="/report"
            className="inline-block bg-accent text-primary font-bold px-8 py-3.5 rounded-lg text-base hover:bg-accent/90 transition-colors"
          >
            Report an Issue
          </Link>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-white border-b border-gray-200 px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-8">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Submit your report',
                desc: 'Fill out a short form describing the issue, its location, and your contact information.',
              },
              {
                step: '2',
                title: 'We route it automatically',
                desc: 'Your report is sent directly to the responsible FNSB department or Alaska DOT.',
              },
              {
                step: '3',
                title: 'Track the progress',
                desc: 'Use your reference number to check the status of your report at any time.',
              },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent issues */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-900">Recent Community Reports</h2>
          <Link href="/feed" className="text-sm text-primary font-medium hover:underline">
            View all →
          </Link>
        </div>

        {!recentIssues || recentIssues.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>No reports yet — be the first to submit one.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentIssues.map(issue => (
              <IssueCard key={issue.id} issue={issue as any} />
            ))}
          </div>
        )}
      </div>

      {/* Categories preview */}
      <div className="bg-white border-t border-gray-200 px-4 py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-5 text-center">What can you report?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { icon: '🚗', label: 'Transportation', sub: 'Potholes, streetlights, signs' },
              { icon: '💧', label: 'Utilities', sub: 'Water, sewer, power' },
              { icon: '🌳', label: 'Public Spaces', sub: 'Parks, graffiti, dumping' },
              { icon: '⚠️', label: 'Safety', sub: 'Vehicles, structures, animals' },
              { icon: '🌿', label: 'Environment', sub: 'Air quality, noise' },
            ].map(cat => (
              <Link
                key={cat.label}
                href={`/report?step=1`}
                className="flex flex-col items-center text-center p-4 rounded-lg border border-gray-200 hover:border-primary hover:bg-primary/5 transition-colors"
              >
                <span className="text-2xl mb-1">{cat.icon}</span>
                <span className="text-xs font-semibold text-gray-900">{cat.label}</span>
                <span className="text-xs text-gray-400 mt-0.5 hidden sm:block">{cat.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white px-4 py-8 mt-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-semibold">FNSB Community Issue Reporter</p>
              <p className="text-white/60 text-sm mt-1">
                An unofficial citizen reporting tool for Fairbanks North Star Borough, Alaska.
                Not affiliated with or endorsed by FNSB.
              </p>
            </div>
            <div className="flex gap-4 text-sm text-white/70">
              <Link href="/feed" className="hover:text-white">Feed</Link>
              <Link href="/report" className="hover:text-white">Report</Link>
              <Link href="/sign-in" className="hover:text-white">Sign in</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
