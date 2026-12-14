import React from 'react';
import { Music2, Sparkles } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  title = 'No songs created yet',
  description = 'Turn a cherished memory into a personalised song for someone you love.',
  actionLabel = 'Create Your First Song',
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  icon: Icon = Music2,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-violet-200 bg-white/80 px-6 py-14 text-center max-w-xl mx-auto shadow-sm">
      <div className="mx-auto mb-5 h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-100 to-pink-100 text-violet-700 flex items-center justify-center shadow-inner">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-[#1E1038] mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto mb-6">{description}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {actionLabel && onAction && (
          <Button onClick={onAction} icon={Sparkles}>
            {actionLabel}
          </Button>
        )}
        {secondaryActionLabel && onSecondaryAction && (
          <Button variant="outline" onClick={onSecondaryAction}>
            {secondaryActionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

