'use client';
import { useState } from 'react';
import { ReportDraft } from './ReportForm';

const CATEGORIES = [
  {
    label: 'Transportation',
    icon: '🚗',
    subcategories: ['Pothole / Road Damage', 'Streetlight Out', 'Road Signage', 'Snow / Ice Removal', 'Sidewalk Damage'],
  },
  {
    label: 'Utilities',
    icon: '💧',
    subcategories: ['Water Main Issue', 'Sewer / Drainage Problem', 'Power Outage'],
  },
  {
    label: 'Public Spaces',
    icon: '🌳',
    subcategories: ['Park Maintenance', 'Graffiti / Vandalism', 'Illegal Dumping', 'Playground Equipment'],
  },
  {
    label: 'Safety',
    icon: '⚠️',
    subcategories: ['Abandoned Vehicle', 'Unsafe Structure', 'Animal Control'],
  },
  {
    label: 'Environment',
    icon: '🌿',
    subcategories: ['Air Quality', 'Noise Complaint'],
  },
];

interface Props {
  draft: ReportDraft;
  onNext: (updates: Partial<ReportDraft>) => void;
}

export default function StepCategory({ draft, onNext }: Props) {
  const [selectedCategory, setSelectedCategory] = useState(draft.category ?? '');
  const [selectedSubcategory, setSelectedSubcategory] = useState(draft.subcategory ?? '');

  const cat = CATEGORIES.find(c => c.label === selectedCategory);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">What type of issue are you reporting?</h2>
        <p className="text-sm text-gray-500">Select the category that best describes the problem.</p>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <button
            key={c.label}
            onClick={() => { setSelectedCategory(c.label); setSelectedSubcategory(''); }}
            className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 text-sm font-medium transition-colors
              ${selectedCategory === c.label
                ? 'border-primary bg-primary text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-primary'
              }`}
          >
            <span className="text-2xl">{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Subcategory grid */}
      {cat && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">What specifically is the issue?</h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {cat.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub)}
                className={`rounded-lg border-2 px-4 py-3 text-sm text-left font-medium transition-colors
                  ${selectedSubcategory === sub
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-primary'
                  }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Next button */}
      <button
        disabled={!selectedCategory || !selectedSubcategory}
        onClick={() => onNext({ category: selectedCategory, subcategory: selectedSubcategory })}
        className="w-full rounded-lg bg-primary px-6 py-3 text-white font-medium disabled:opacity-40 hover:bg-primary/90 transition-colors"
      >
        Continue
      </button>
    </div>
  );
}
