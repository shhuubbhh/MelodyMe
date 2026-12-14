import React from 'react';
import { CheckCircle2, Clock3, FileEdit, Sparkles } from 'lucide-react';

const STATUS_MAP = {
  Completed: {
    label: 'Completed',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    icon: CheckCircle2,
  },
  'In Progress': {
    label: 'In Progress',
    classes: 'bg-violet-50 text-violet-700 border-violet-200/80',
    icon: Clock3,
  },
  'Lyrics Ready': {
    label: 'Lyrics Ready',
    classes: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/80',
    icon: Sparkles,
  },
  Draft: {
    label: 'Draft',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: FileEdit,
  },
};

export function StatusBadge({ status = 'Completed' }) {
  const config = STATUS_MAP[status] || STATUS_MAP.Draft;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.classes}`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{config.label}</span>
    </span>
  );
}

