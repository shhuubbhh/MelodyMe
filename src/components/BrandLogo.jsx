import React from 'react';
import { Link } from 'react-router-dom';
import { Music2 } from 'lucide-react';

export function BrandLogo({ to = '/', dark = false, showTagline = false, size = 'md' }) {
  const iconSizes = {
    sm: 'h-8 w-8 rounded-xl',
    md: 'h-10 w-10 rounded-xl',
    lg: 'h-12 w-12 rounded-2xl',
  };

  return (
    <Link to={to} className="inline-flex items-center gap-3 group focus:outline-none">
      <span
        className={`${iconSizes[size]} bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-white flex items-center justify-center shadow-md shadow-violet-500/25 transition-transform duration-300 group-hover:scale-105`}
      >
        <Music2 className={size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'} />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-serif font-semibold tracking-tight leading-none ${
            size === 'lg' ? 'text-2xl' : 'text-xl'
          } ${dark ? 'text-white' : 'text-[#13112B]'}`}
        >
          Melody<span className="text-violet-600">Me</span>
        </span>
        {showTagline && (
          <span className={`text-[11px] mt-1 tracking-wide ${dark ? 'text-violet-200/80' : 'text-slate-500'}`}>
            Your Story. Your Song. Your Melody.
          </span>
        )}
      </span>
    </Link>
  );
}

