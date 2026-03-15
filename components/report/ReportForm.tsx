'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import StepCategory from './StepCategory';
import StepDescription from './StepDescription';
import StepLocation from './StepLocation';
import StepContact from './StepContact';
import StepReview from './StepReview';

const STORAGE_KEY = 'fnsb_report_draft';
const TOTAL_STEPS = 5;

export interface ReportDraft {
  category?: string;
  subcategory?: string;
  description?: string;
  photoFiles?: string[]; // base64 or object URLs stored client-side
  locationAddress?: string;
  locationLat?: number;
  locationLng?: number;
  submitterName?: string;
  submitterEmail?: string;
  submitterPhone?: string;
}

export default function ReportForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const step = Number(searchParams.get('step') ?? '1');

  const [draft, setDraft] = useState<ReportDraft>({});

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setDraft(JSON.parse(saved));
    } catch {}
  }, []);

  function updateDraft(updates: Partial<ReportDraft>) {
    const next = { ...draft, ...updates };
    setDraft(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function goToStep(n: number) {
    router.push(`/report?step=${n}`);
  }

  const progressPct = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-primary text-white px-4 py-4">
        <h1 className="text-lg font-semibold">Report a Community Issue</h1>
        <p className="text-sm opacity-75 mt-1">Step {step} of {TOTAL_STEPS}</p>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-gray-200">
        <div
          className="h-1 bg-accent transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Step content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {step === 1 && (
          <StepCategory
            draft={draft}
            onNext={(updates) => { updateDraft(updates); goToStep(2); }}
          />
        )}
        {step === 2 && (
          <StepDescription
            draft={draft}
            onNext={(updates) => { updateDraft(updates); goToStep(3); }}
            onBack={() => goToStep(1)}
          />
        )}
        {step === 3 && (
          <StepLocation
            draft={draft}
            onNext={(updates) => { updateDraft(updates); goToStep(4); }}
            onBack={() => goToStep(2)}
          />
        )}
        {step === 4 && (
          <StepContact
            draft={draft}
            onNext={(updates) => { updateDraft(updates); goToStep(5); }}
            onBack={() => goToStep(3)}
          />
        )}
        {step === 5 && (
          <StepReview
            draft={draft}
            onBack={() => goToStep(4)}
            onSubmitted={() => {
              try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
            }}
          />
        )}
      </div>
    </div>
  );
}
