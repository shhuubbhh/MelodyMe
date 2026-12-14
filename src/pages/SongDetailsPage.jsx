import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Download,
  Edit3,
  Heart,
  Languages,
  Mic2,
  Music,
  Share2,
  Sparkles,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { AlbumArtwork } from '../components/AlbumArtwork';
import { AudioPlayer } from '../components/AudioPlayer';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ShareSongModal } from '../components/ShareSongModal';
import { usePlayer, useSongs, useToast } from '../hooks';
import { formatDate } from '../utils/formatters';

export function SongDetailsPage() {
  const { songId } = useParams();
  const navigate = useNavigate();
  const { getSongById, toggleFavourite } = useSongs();
  const { currentSong, isPlaying } = usePlayer();
  const { showToast } = useToast();
  const [shareOpen, setShareOpen] = useState(false);

  const song = getSongById(songId);

  if (!song) {
    return (
      <AppLayout title="Song Details">
        <EmptyState
          title="Song not found"
          description="This song may have been cleared or does not exist in your demo library."
          actionLabel="Back to My Songs"
          onAction={() => navigate('/songs')}
        />
      </AppLayout>
    );
  }

  const isThisPlaying = currentSong?.id === song.id && isPlaying;

  const handleDownloadDemo = () => {
    showToast({
      variant: 'info',
      title: 'Download Placeholder (Demo)',
      message: `Audio download for "${song.title}" will be enabled once Supabase Storage is connected.`,
    });
  };

  return (
    <AppLayout
      title={song.title}
      subtitle={`Personalised ${song.occasion} gift for ${song.recipientName}`}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/songs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-violet-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to My Songs
          </Link>

          <div className="flex items-center gap-2">
            <Link to={`/lyrics/${song.id}`}>
              <Button variant="outline" size="sm" icon={Edit3}>
                View / Edit Lyrics
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Gift Showcase Card */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 shadow-xl shadow-violet-950/5 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 max-w-sm mx-auto w-full">
            <AlbumArtwork
              title={song.title}
              recipientName={song.recipientName}
              occasion={song.occasion}
              variant={song.coverVariant}
              size="lg"
              spinning={isThisPlaying}
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status={song.status} />
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-800 border border-violet-100">
                {song.occasion}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 ml-auto">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(song.createdAt)}
              </span>
            </div>

            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
                {song.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Dedicated to <strong className="text-[#13112B]">{song.recipientName}</strong> •{' '}
                <span>{song.relationship}</span>
              </p>
            </div>

            {/* Metadata Pills */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAFAFC] border border-slate-200 text-slate-700 font-medium">
                <Music className="w-3.5 h-3.5 text-violet-600" />
                {song.genre}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAFAFC] border border-slate-200 text-slate-700 font-medium">
                <Languages className="w-3.5 h-3.5 text-violet-600" />
                {song.language}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAFAFC] border border-slate-200 text-slate-700 font-medium">
                <Mic2 className="w-3.5 h-3.5 text-violet-600" />
                {song.vocalPreference}
              </span>
              {song.emotions?.map((emotion) => (
                <span
                  key={emotion}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-pink-50 border border-pink-100 text-pink-700 font-medium"
                >
                  <Sparkles className="w-3 h-3" />
                  {emotion}
                </span>
              ))}
            </div>

            {/* Audio Player & Waveform */}
            <AudioPlayer song={song} />

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button icon={Share2} onClick={() => setShareOpen(true)}>
                Share Gift
              </Button>
              <Button variant="secondary" icon={Download} onClick={handleDownloadDemo}>
                Download (Demo)
              </Button>
              <Button
                variant="outline"
                icon={Heart}
                onClick={() => toggleFavourite(song.id)}
                className={song.isFavourite ? 'text-pink-600! border-pink-200! bg-pink-50!' : ''}
              >
                {song.isFavourite ? 'Favourited' : 'Favourite'}
              </Button>
            </div>
          </div>
        </div>

        {/* Story & Lyrics Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 space-y-4 h-fit">
            <h3 className="font-serif text-xl font-semibold text-[#1E1038]">The Story Behind It</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {song.memories}
            </p>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#1E1038]">Song Lyrics</h3>
              <Link
                to={`/lyrics/${song.id}`}
                className="text-xs font-semibold text-violet-700 hover:underline"
              >
                Edit lyrics
              </Link>
            </div>

            <div className="space-y-5">
              {(song.lyrics || []).map((block, index) => (
                <div
                  key={`${block.section}-${index}`}
                  className="rounded-2xl bg-[#FAFAFC] border border-slate-100 p-5 space-y-2"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-violet-700">
                    {block.section}
                  </p>
                  <p className="font-serif text-base text-[#1E1038] leading-relaxed whitespace-pre-line">
                    {block.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ShareSongModal song={song} isOpen={shareOpen} onClose={() => setShareOpen(false)} />
    </AppLayout>
  );
}

