'use client';
import { useState } from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import ReferenceChip from '@/components/ui/ReferenceChip';
import IssueDrawer from './IssueDrawer';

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

type SortKey = 'created_at' | 'status' | 'category';

interface Props {
  issues: Issue[];
}

export default function IssuesTable({ issues: initialIssues }: Props) {
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('created_at');
  const [sortAsc, setSortAsc] = useState(false);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortAsc(a => !a);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  }

  const sorted = [...issues].sort((a, b) => {
    const av = a[sortKey] ?? '';
    const bv = b[sortKey] ?? '';
    return sortAsc
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av));
  });

  function handleUpdated(updated: Issue) {
    setIssues(prev => prev.map(i => i.id === updated.id ? updated : i));
    setSelectedIssue(updated);
  }

  function SortHeader({ label, k }: { label: string; k: SortKey }) {
    return (
      <th
        onClick={() => handleSort(k)}
        className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer hover:text-gray-700 select-none"
      >
        {label} {sortKey === k ? (sortAsc ? '↑' : '↓') : ''}
      </th>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <SortHeader label="Reference" k="created_at" />
                <SortHeader label="Category" k="category" />
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Location</th>
                <SortHeader label="Status" k="status" />
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sorted.map(issue => {
                const date = new Date(issue.created_at).toLocaleDateString('en-US', {
                  month: 'short', day: 'numeric', year: 'numeric',
                  timeZone: 'America/Anchorage',
                });
                return (
                  <tr
                    key={issue.id}
                    onClick={() => setSelectedIssue(issue)}
                    className="cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-3 py-3">
                      <ReferenceChip referenceNumber={issue.reference_number} />
                    </td>
                    <td className="px-3 py-3">
                      <p className="font-medium text-gray-900">{issue.category}</p>
                      <p className="text-gray-500 text-xs">{issue.subcategory}</p>
                    </td>
                    <td className="px-3 py-3 max-w-xs">
                      <p className="text-gray-700 truncate">{issue.location_address}</p>
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={issue.status} />
                    </td>
                    <td className="px-3 py-3 text-gray-500 text-xs whitespace-nowrap">{date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedIssue && (
        <IssueDrawer
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
}
