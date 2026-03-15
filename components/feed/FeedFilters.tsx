interface Props {
  categories: string[];
  statuses: string[];
  selectedCategory: string;
  selectedStatus: string;
  onCategoryChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Submitted',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

export default function FeedFilters({
  categories,
  statuses,
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={selectedCategory}
        onChange={e => onCategoryChange(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="">All categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select
        value={selectedStatus}
        onChange={e => onStatusChange(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="">All statuses</option>
        {statuses.map(s => <option key={s} value={s}>{STATUS_LABELS[s] ?? s}</option>)}
      </select>
    </div>
  );
}
