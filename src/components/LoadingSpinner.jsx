import React from 'react';
import { Music } from 'lucide-react';

export function LoadingSpinner({ label = 'Preparing your melody...', size = 'md' }) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-10 w-10';

  return (
    <div className="flex flex-col items-center justify-center py-8 gap-3">
      <div
        className={`${boxSize} rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-violet-500/25 animate-pulse`}
      >
        <Music className="w-5 h-5 animate-bounce" />
      </div>
      {label && <p className="text-sm font-medium text-slate-500">{label}</p>}
    </div>
  );
}

