import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Download,
  Heart,
  Music,
  Pause,
  Play,
  Share2,
} from 'lucide-react';
import { AlbumArtwork } from './AlbumArtwork';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/formatters';
import { usePlayer, useSongs, useToast } from '../hooks';

export function SongCard({ song, view = 'grid', onShare }) {
  const { currentSong, isPlaying, playSong } = usePlayer();
  const { toggleFavourite } = useSongs();
  const { showToast } = useToast();

  const isThisPlaying = currentSong?.id === song.id && isPlaying;
  const detailsPath =
    song.status === 'Lyrics Ready'
      ? `/lyrics/${song.id}`
      : song.status === 'In Progress'
        ? `/generate/${song.id}`
        : `/songs/${song.id}`;

  const handleDownloadDemo = (e) => {
    e.preventDefault();
    e.stopPropagation();
    showToast({
      variant: 'info',
      title: 'Download Placeholder (Demo)',
      message: `High-quality MP3/WAV export for "${song.title}" will be served from Supabase Storage once connected.`,
    });
  };

  const handleShareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onShare) onShare(song);
  };

  if (view === 'list') {
    return (
      <div className="group rounded-2xl bg-white border border-slate-200/80 p-4 hover:border-violet-200 hover:shadow-md hover:shadow-violet-950/5 transition-all flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="relative shrink-0">
            <AlbumArtwork
              title={song.title}
              recipientName={song.recipientName}
              occasion={song.occasion}
              variant={song.coverVariant}
              size="sm"
              spinning={isThisPlaying}
            />
            <button
              type="button"
              onClick={() => playSong(song)}
              aria-label={isThisPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
              className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/35 opacity-0 group-hover:opacity-100 text-white transition-opacity cursor-pointer"
            >
              {isThisPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={detailsPath}
                className="font-serif font-semibold text-base text-[#1E1038] hover:text-violet-700 truncate"
              >
                {song.title}
              </Link>
              <StatusBadge status={song.status} />
            </div>
            <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                For <strong className="text-slate-700">{song.recipientName}</strong>
              </span>
              <span>• {song.occasion}</span>
              <span>• {song.genre}</span>
              <span>• {song.duration}</span>
              <span>• {formatDate(song.createdAt)}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => playSong(song)}
            aria-label={isThisPlaying ? 'Pause' : 'Play'}
            className="h-9 w-9 rounded-xl bg-violet-50 text-violet-700 hover:bg-violet-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => toggleFavourite(song.id)}
            aria-label={song.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              song.isFavourite
                ? 'bg-pink-50 border-pink-200 text-pink-600'
                : 'border-slate-200 text-slate-400 hover:text-pink-600 hover:border-pink-200'
            }`}
          >
            <Heart className={`w-4 h-4 ${song.isFavourite ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleDownloadDemo}
            aria-label="Download demo"
            className="h-9 w-9 rounded-xl border border-slate-200 text-slate-500 hover:text-violet-700 hover:border-violet-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          {onShare && (
            <button
              type="button"
              onClick={handleShareClick}
              aria-label="Share song"
              className="h-9 w-9 rounded-xl border border-slate-200 text-slate-500 hover:text-violet-700 hover:border-violet-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}

          <Link
            to={detailsPath}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 transition-colors"
          >
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-3xl bg-white border border-slate-200/80 p-4 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-950/5 transition-all duration-300 flex flex-col">
      <div className="relative mb-4">
        <AlbumArtwork
          title={song.title}
          recipientName={song.recipientName}
          occasion={song.occasion}
          variant={song.coverVariant}
          size="md"
          spinning={isThisPlaying}
        />

        <button
          type="button"
          onClick={() => toggleFavourite(song.id)}
          aria-label={song.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`absolute top-3 right-3 z-20 h-9 w-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
            song.isFavourite
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-black/25 text-white hover:bg-black/45'
          }`}
        >
          <Heart className={`w-4 h-4 ${song.isFavourite ? 'fill-current' : ''}`} />
        </button>

        <button
          type="button"
          onClick={() => playSong(song)}
          aria-label={isThisPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
          className="absolute bottom-3 right-3 z-20 h-11 w-11 rounded-full bg-white text-violet-700 shadow-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <StatusBadge status={song.status} />
          <span className="text-xs font-medium text-slate-400">{song.duration}</span>
        </div>

        <div>
          <Link
            to={detailsPath}
            className="font-serif font-semibold text-lg text-[#1E1038] hover:text-violet-700 line-clamp-1 transition-colors"
          >
            {song.title}
          </Link>
          <p className="text-xs text-slate-600 mt-0.5">
            For <span className="font-semibold text-[#13112B]">{song.recipientName}</span> •{' '}
            {song.occasion}
          </p>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
          <span className="inline-flex items-center gap-1">
            <Music className="w-3.5 h-3.5 text-violet-500" />
            {song.genre}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {formatDate(song.createdAt)}
          </span>
        </div>

        <div className="pt-3 mt-auto border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={detailsPath}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900"
          >
            {song.status === 'Lyrics Ready'
              ? 'Review Lyrics'
              : song.status === 'In Progress'
                ? 'View Progress'
                : 'View Details'}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleDownloadDemo}
              aria-label="Download demo"
              className="p-1.5 rounded-lg text-slate-400 hover:text-violet-700 hover:bg-violet-50 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
            {onShare && (
              <button
                type="button"
                onClick={handleShareClick}
                aria-label="Share song"
                className="p-1.5 rounded-lg text-slate-400 hover:text-violet-700 hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

