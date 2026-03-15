interface Props {
  status: 'submitted' | 'in_progress' | 'resolved' | string;
}

const CONFIG = {
  submitted: { label: 'Submitted', bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-400' },
  in_progress: { label: 'In Progress', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  resolved: { label: 'Resolved', bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
};

export default function StatusBadge({ status }: Props) {
  const cfg = CONFIG[status as keyof typeof CONFIG] ?? CONFIG.submitted;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}
