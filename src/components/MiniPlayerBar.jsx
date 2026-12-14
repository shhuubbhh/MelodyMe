import React from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play, X } from 'lucide-react';
import { usePlayer } from '../hooks';
import { AlbumArtwork } from './AlbumArtwork';
import { formatSeconds } from '../utils/formatters';

export function MiniPlayerBar() {
  const { currentSong, isPlaying, progressSeconds, playSong, stopPlayer } = usePlayer();

  if (!currentSong) return null;

  const total = currentSong.durationSeconds || 180;
  const pct = Math.min(100, Math.round((progressSeconds / total) * 100));

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-[#1E1038]/95 text-white border border-violet-400/20 shadow-2xl shadow-violet-950/35 backdrop-blur-lg overflow-hidden">
      <div className="h-1 w-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="px-4 py-2.5 flex items-center justify-between gap-3">
        <Link to={`/songs/${currentSong.id}`} className="flex items-center gap-3 min-w-0 flex-1">
          <AlbumArtwork
            title={currentSong.title}
            variant={currentSong.coverVariant}
            size="xs"
            spinning={isPlaying}
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{currentSong.title}</p>
            <p className="text-xs text-violet-200/80 truncate">
              For {currentSong.recipientName} • Demo Preview ({formatSeconds(progressSeconds)} /{' '}
              {currentSong.duration || formatSeconds(total)})
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => playSong(currentSong)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="h-9 w-9 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={stopPlayer}
            aria-label="Close player"
            className="p-1.5 rounded-lg text-violet-200/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

