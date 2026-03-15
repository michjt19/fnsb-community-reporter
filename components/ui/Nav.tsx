import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="bg-primary text-white px-4 py-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-bold text-sm sm:text-base hover:opacity-90">
          FNSB Community Reporter
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/feed" className="opacity-80 hover:opacity-100 transition-opacity">Feed</Link>
          <Link href="/dashboard" className="opacity-80 hover:opacity-100 transition-opacity hidden sm:block">My Reports</Link>
          <Link
            href="/report"
            className="bg-accent text-primary font-semibold px-3 py-1.5 rounded-lg hover:bg-accent/90 transition-colors text-xs sm:text-sm"
          >
            Report Issue
          </Link>
        </div>
      </div>
    </nav>
  );
}
