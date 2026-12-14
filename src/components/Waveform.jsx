import React, { useMemo } from 'react';
import { generateWaveformHeights } from '../utils/formatters';

export function Waveform({
  seed = 'melody',
  bars = 36,
  progress = 0,
  isPlaying = false,
  heightClass = 'h-12',
  dark = false,
  onSeek,
}) {
  const heights = useMemo(() => generateWaveformHeights(seed, bars), [seed, bars]);

  return (
    <div
      className={`flex items-center gap-[3px] w-full ${heightClass} ${
        onSeek ? 'cursor-pointer' : ''
      }`}
      role={onSeek ? 'slider' : undefined}
      aria-label={onSeek ? 'Song progress waveform' : undefined}
      aria-valuenow={onSeek ? Math.round(progress * 100) : undefined}
    >
      {heights.map((h, idx) => {
        const ratio = (idx + 1) / heights.length;
        const active = ratio <= progress;
        return (
          <button
            key={idx}
            type="button"
            disabled={!onSeek}
            onClick={() => onSeek && onSeek(idx / heights.length)}
            style={{
              height: `${h}%`,
              animationDelay: `${(idx % 8) * 90}ms`,
            }}
            className={`flex-1 rounded-full transition-all duration-200 ${
              onSeek ? 'cursor-pointer hover:opacity-90' : 'cursor-default'
            } ${
              active
                ? 'bg-gradient-to-t from-violet-600 to-pink-500'
                : dark
                  ? 'bg-white/25'
                  : 'bg-violet-200/80'
            } ${isPlaying ? 'animate-wave-bar' : ''}`}
          />
        );
      })}
    </div>
  );
}

