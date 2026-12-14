import React from 'react';
import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { formatSeconds } from '../utils/formatters';
import { Waveform } from './Waveform';

export function AudioPlayer({ song, dark = false, compact = false }) {
  const { currentSong, isPlaying, progressSeconds, playSong, seekTo } = usePlayer();

  if (!song) return null;

  const isThisSong = currentSong?.id === song.id;
  const activePlaying = isThisSong && isPlaying;
  const currentSec = isThisSong ? progressSeconds : 0;
  const totalSec = song.durationSeconds || 180;
  const progressRatio = totalSec > 0 ? Math.min(1, currentSec / totalSec) : 0;

  const handleWaveformSeek = (ratio) => {
    if (!isThisSong) {
      playSong(song);
    }
    seekTo(Math.round(ratio * totalSec));
  };

  return (
    <div
      className={`rounded-2xl border p-4 transition-all ${
        dark
          ? 'bg-white/10 border-white/15 text-white backdrop-blur-md'
          : 'bg-violet-50/60 border-violet-100 text-[#13112B]'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={() => playSong(song)}
          aria-label={activePlaying ? `Pause ${song.title}` : `Play ${song.title}`}
          className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 text-white flex items-center justify-center shadow-md shadow-violet-500/30 hover:scale-105 transition-transform cursor-pointer"
        >
          {activePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className={`font-semibold truncate ${dark ? 'text-white' : 'text-[#1E1038]'}`}>
              {song.title}
            </span>
            <span
              className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                dark ? 'bg-white/15 text-violet-100' : 'bg-white text-violet-700 border border-violet-100'
              }`}
            >
              Demo Player
            </span>
          </div>

          <Waveform
            seed={song.id || song.title}
            bars={compact ? 24 : 38}
            heightClass={compact ? 'h-7' : 'h-10'}
            progress={progressRatio}
            isPlaying={activePlaying}
            dark={dark}
            onSeek={handleWaveformSeek}
          />

          <div
            className={`flex items-center justify-between text-[11px] font-medium ${
              dark ? 'text-violet-200/80' : 'text-slate-500'
            }`}
          >
            <span>{formatSeconds(currentSec)}</span>
            <div className="flex items-center gap-3">
              {isThisSong && currentSec > 0 && (
                <button
                  type="button"
                  onClick={() => seekTo(0)}
                  className="inline-flex items-center gap-1 hover:text-violet-500 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restart
                </button>
              )}
              <span className="inline-flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" />
                {song.duration || formatSeconds(totalSec)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

