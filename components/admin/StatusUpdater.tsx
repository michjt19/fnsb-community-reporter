'use client';
import { useState } from 'react';
import { updateIssueStatus } from '@/app/(admin)/admin/actions';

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
  onUpdated: (updated: Issue) => void;
}

const STATUS_OPTIONS = [
  { value: 'submitted', label: 'Submitted' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
];

export default function StatusUpdater({ issue, onUpdated }: Props) {
  const [newStatus, setNewStatus] = useState(issue.status);
  const [adminNote, setAdminNote] = useState(issue.admin_notes ?? '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const result = await updateIssueStatus({
      issueId: issue.id,
      referenceNumber: issue.reference_number,
      newStatus,
      adminNote: adminNote.trim() || undefined,
      submitterEmail: issue.submitter_email,
      submitterName: issue.submitter_name,
    });
    setSaving(false);
    if (result.error) {
      setMessage(`Error: ${result.error}`);
    } else {
      setMessage('Status updated.');
      onUpdated({ ...issue, status: newStatus, admin_notes: adminNote.trim() || issue.admin_notes });
    }
  }

  return (
    <div className="border-t border-gray-200 pt-5">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Update Status</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={newStatus}
            onChange={e => setNewStatus(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {STATUS_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Admin note <span className="text-gray-400">(optional — included in status update email)</span>
          </label>
          <textarea
            value={adminNote}
            onChange={e => setAdminNote(e.target.value)}
            rows={3}
            placeholder="Add a note for the submitter..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        {message && (
          <p className={`text-sm ${message.startsWith('Error') ? 'text-red-600' : 'text-green-600'}`}>
            {message}
          </p>
        )}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40 hover:bg-primary/90"
        >
          {saving ? 'Saving...' : 'Save update'}
        </button>
      </div>
    </div>
  );
}
