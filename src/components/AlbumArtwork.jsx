import React from 'react';
import { Disc3, Heart, Music2 } from 'lucide-react';

const PALETTES = {
  'violet-rose': 'from-[#2D1657] via-violet-600 to-pink-500',
  'indigo-fuchsia': 'from-[#13112B] via-indigo-700 to-fuchsia-500',
  'midnight-lavender': 'from-[#1E1038] via-purple-700 to-violet-400',
  'plum-gold': 'from-[#2A103C] via-fuchsia-700 to-amber-400',
  'navy-violet': 'from-[#0F172A] via-violet-800 to-indigo-400',
};

export function AlbumArtwork({
  title = 'MelodyMe',
  recipientName = '',
  occasion = '',
  variant = 'violet-rose',
  size = 'md',
  spinning = false,
  className = '',
}) {
  const gradient = PALETTES[variant] || PALETTES['violet-rose'];

  const sizeClasses = {
    xs: 'w-12 h-12 rounded-xl',
    sm: 'w-16 h-16 rounded-2xl',
    md: 'w-full aspect-square rounded-2xl',
    lg: 'w-full aspect-square rounded-3xl',
  };

  const compact = size === 'xs' || size === 'sm';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} text-white select-none shadow-md ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    >
      {/* Subtle vinyl rings */}
      <div
        className={`absolute inset-0 flex items-center justify-center opacity-20 ${
          spinning ? 'animate-spin-slow' : ''
        }`}
      >
        <div className="w-[82%] h-[82%] rounded-full border border-white/40 flex items-center justify-center">
          <div className="w-[62%] h-[62%] rounded-full border border-white/30 flex items-center justify-center">
            <div className="w-[34%] h-[34%] rounded-full border border-white/50" />
          </div>
        </div>
      </div>

      {/* Soft ambient highlight */}
      <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/15 blur-xl pointer-events-none" />

      {compact ? (
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {spinning ? <Disc3 className="w-6 h-6 animate-spin-slow" /> : <Music2 className="w-5 h-5" />}
        </div>
      ) : (
        <div className="relative z-10 h-full w-full p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-sm border border-white/20">
              <Heart className="w-2.5 h-2.5 fill-current" />
              {occasion || 'Personalised'}
            </span>
            <Music2 className="w-4 h-4 text-white/80" />
          </div>

          <div className="space-y-1">
            {recipientName && (
              <p className="text-[11px] font-medium uppercase tracking-widest text-violet-100/85">
                For {recipientName}
              </p>
            )}
            <p className="font-serif font-semibold text-base sm:text-lg leading-snug line-clamp-2 drop-shadow-sm">
              {title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

