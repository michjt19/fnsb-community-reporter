'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ReportDraft } from './ReportForm';
import { submitIssue } from '@/app/(public)/report/actions';

interface Props {
  draft: ReportDraft;
  onBack: () => void;
  onSubmitted: () => void;
}

export default function StepReview({ draft, onBack, onSubmitted }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const photos: File[] = typeof window !== 'undefined'
        ? ((window as any).__fnsb_photos ?? [])
        : [];

      const formData = new FormData();
      formData.append('category', draft.category ?? '');
      formData.append('subcategory', draft.subcategory ?? '');
      formData.append('description', draft.description ?? '');
      formData.append('locationAddress', draft.locationAddress ?? '');
      formData.append('locationLat', String(draft.locationLat ?? ''));
      formData.append('locationLng', String(draft.locationLng ?? ''));
      formData.append('submitterName', draft.submitterName ?? '');
      formData.append('submitterEmail', draft.submitterEmail ?? '');
      formData.append('submitterPhone', draft.submitterPhone ?? '');
      photos.forEach((file, i) => formData.append(`photo_${i}`, file));

      const result = await submitIssue(formData);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }

      onSubmitted();
      router.push(`/track/${result.referenceNumber}`);
    } catch (e) {
      setError('Submission failed. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Review your report</h2>
        <p className="text-sm text-gray-500">Please confirm the details before submitting.</p>
      </div>

      <div className="rounded-lg border border-gray-200 divide-y divide-gray-100 bg-white">
        <Row label="Category" value={draft.category} />
        <Row label="Subcategory" value={draft.subcategory} />
        <Row label="Description" value={draft.description} />
        <Row label="Location" value={draft.locationAddress} />
        <Row label="Name" value={draft.submitterName} />
        <Row label="Email" value={draft.submitterEmail} />
        {draft.submitterPhone && <Row label="Phone" value={draft.submitterPhone} />}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onBack} disabled={loading} className="flex-1 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-40">
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white font-medium disabled:opacity-40 hover:bg-primary/90"
        >
          {loading ? 'Submitting...' : 'Submit Report'}
        </button>
      </div>

      <p className="text-xs text-center text-gray-400">
        Your report will be sent to the responsible FNSB department. You will receive a confirmation email.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="px-4 py-3 flex gap-4">
      <span className="text-sm font-medium text-gray-500 w-28 shrink-0">{label}</span>
      <span className="text-sm text-gray-900">{value ?? '—'}</span>
    </div>
  );
}
