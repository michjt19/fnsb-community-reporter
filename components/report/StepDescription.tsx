'use client';
import { useRef, useState } from 'react';
import { ReportDraft } from './ReportForm';

interface Props {
  draft: ReportDraft;
  onNext: (updates: Partial<ReportDraft>) => void;
  onBack: () => void;
}

export default function StepDescription({ draft, onNext, onBack }: Props) {
  const [description, setDescription] = useState(draft.description ?? '');
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MIN_CHARS = 20;
  const isValid = description.trim().length >= MIN_CHARS;

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const newFiles = Array.from(files).slice(0, 3 - photos.length);
    const newPreviews = newFiles.map(f => URL.createObjectURL(f));
    setPhotos(prev => [...prev, ...newFiles].slice(0, 3));
    setPreviews(prev => [...prev, ...newPreviews].slice(0, 3));
  }

  function removePhoto(i: number) {
    URL.revokeObjectURL(previews[i]);
    setPhotos(prev => prev.filter((_, idx) => idx !== i));
    setPreviews(prev => prev.filter((_, idx) => idx !== i));
  }

  // Store files in a module-level variable so the Server Action can access them
  // (we can't put File objects in sessionStorage — they get serialized in StepReview)
  if (typeof window !== 'undefined') {
    (window as any).__fnsb_photos = photos;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Describe the issue</h2>
        <p className="text-sm text-gray-500">Category: <strong>{draft.category}</strong> — {draft.subcategory}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description <span className="text-gray-400">(minimum {MIN_CHARS} characters)</span>
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={5}
          placeholder="Please describe the issue in detail. Include any relevant information that would help the department address it."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <p className={`text-xs mt-1 ${description.length < MIN_CHARS ? 'text-gray-400' : 'text-green-600'}`}>
          {description.length}/{MIN_CHARS} characters minimum
        </p>
      </div>

      {/* Photo upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Photos <span className="text-gray-400">(optional, max 3)</span>
        </label>
        <div className="flex gap-2 flex-wrap">
          {previews.map((url, i) => (
            <div key={i} className="relative">
              <img src={url} alt={`Photo ${i + 1}`} className="w-24 h-24 rounded-lg object-cover border border-gray-200" />
              <button
                onClick={() => removePhoto(i)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
              >
                ×
              </button>
            </div>
          ))}
          {photos.length < 3 && (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-colors text-xs gap-1"
            >
              <span className="text-2xl">+</span>
              Add photo
            </button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={e => handleFiles(e.target.files)}
        />
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-50">
          Back
        </button>
        <button
          disabled={!isValid}
          onClick={() => onNext({ description: description.trim() })}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white font-medium disabled:opacity-40 hover:bg-primary/90"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
