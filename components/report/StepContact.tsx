'use client';
import { useState } from 'react';
import { ReportDraft } from './ReportForm';

interface Props {
  draft: ReportDraft;
  onNext: (updates: Partial<ReportDraft>) => void;
  onBack: () => void;
}

export default function StepContact({ draft, onNext, onBack }: Props) {
  const [name, setName] = useState(draft.submitterName ?? '');
  const [email, setEmail] = useState(draft.submitterEmail ?? '');
  const [phone, setPhone] = useState(draft.submitterPhone ?? '');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = 'Valid email is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (!validate()) return;
    onNext({ submitterName: name.trim(), submitterEmail: email.trim(), submitterPhone: phone.trim() || undefined });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Your contact information</h2>
        <p className="text-sm text-gray-500">This information is shared with the department handling your report. It will not be posted publicly.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full name <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary ${errors.name ? 'border-red-500' : 'border-gray-300 focus:border-primary'}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email address <span className="text-red-500">*</span></label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary ${errors.email ? 'border-red-500' : 'border-gray-300 focus:border-primary'}`}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-gray-400">(optional)</span></label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-50">
          Back
        </button>
        <button
          onClick={handleNext}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white font-medium hover:bg-primary/90"
        >
          Review
        </button>
      </div>
    </div>
  );
}
