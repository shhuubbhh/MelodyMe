import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Heart,
  Music2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { Button } from '../components/Button';
import { SongCard } from '../components/SongCard';
import { EmptyState } from '../components/EmptyState';
import { ShareSongModal } from '../components/ShareSongModal';
import { useAuth, useSongs, useToast } from '../hooks';

const QUICK_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding',
  "Valentine's Day",
  'Friendship',
  "Mother's Day",
  'Graduation',
  'Just Because',
];

export function DashboardPage() {
  const { user } = useAuth();
  const { songs, clearSongs, restoreSampleSongs } = useSongs();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [shareSong, setShareSong] = useState(null);

  const totalCount = songs.length;
  const inProgressCount = songs.filter(
    (s) => s.status === 'In Progress' || s.status === 'Lyrics Ready'
  ).length;
  const completedCount = songs.filter((s) => s.status === 'Completed').length;

  const recentSongs = songs.slice(0, 3);
  const favouriteSongs = songs.filter((s) => s.isFavourite);

  const firstName = user?.fullName?.split(' ')[0] || 'Friend';

  return (
    <AppLayout
      title="Dashboard"
      subtitle="Overview of your personalised songs and memories"
    >
      <div className="space-y-8">
        {/* Welcome Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#13112B] via-[#2D1657] to-[#4C1D95] text-white p-6 sm:p-8 shadow-xl shadow-violet-950/15">
          <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-violet-100">
                <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                Welcome back, {firstName}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Ready to turn another memory into music?
              </h2>
              <p className="text-sm text-violet-100/80">
                Create a bespoke melody for an upcoming birthday, anniversary, or quiet thank-you.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button size="lg" icon={Plus} onClick={() => navigate('/create')}>
                Create New Song
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Songs Created
              </p>
              <p className="font-serif text-3xl font-bold text-[#1E1038] mt-1">{totalCount}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Music2 className="w-6 h-6" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Songs In Progress
              </p>
              <p className="font-serif text-3xl font-bold text-[#1E1038] mt-1">
                {inProgressCount}
              </p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-fuchsia-100 text-fuchsia-700 flex items-center justify-center">
              <Clock3 className="w-6 h-6" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Completed Songs
              </p>
              <p className="font-serif text-3xl font-bold text-[#1E1038] mt-1">
                {completedCount}
              </p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Quick Occasion Shortcuts */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-[#1E1038]">
              Quick Occasion Shortcuts
            </h3>
            <span className="text-xs text-slate-500">Pick an occasion to jump right in</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {QUICK_OCCASIONS.map((occasion) => (
              <button
                key={occasion}
                type="button"
                onClick={() => navigate(`/create?occasion=${encodeURIComponent(occasion)}`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#1E1038] hover:border-violet-400 hover:bg-violet-50 hover:text-violet-800 transition-all cursor-pointer shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                {occasion}
              </button>
            ))}
          </div>
        </section>

        {/* Recent Song Requests */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1E1038]">
                Recent Song Requests
              </h3>
              <p className="text-xs text-slate-500">
                Play previews, continue lyrics review, or open gift details
              </p>
            </div>
            <div className="flex items-center gap-2">
              {songs.length > 0 ? (
                <Button
                  size="sm"
                  variant="ghost"
                  icon={Trash2}
                  onClick={() => {
                    clearSongs();
                    showToast({
                      variant: 'info',
                      title: 'Empty state preview',
                      message: 'Cleared demo songs so you can view the new-user experience.',
                    });
                  }}
                >
                  Preview Empty State
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  icon={RotateCcw}
                  onClick={restoreSampleSongs}
                >
                  Restore Sample Songs
                </Button>
              )}
              <Link
                to="/songs"
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900 px-3 py-2"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {songs.length === 0 ? (
            <EmptyState
              title="Your Musical Library Awaits"
              description="You haven't created any personalised songs yet. Tell us about someone special and turn your favourite memories into a melody."
              actionLabel="Create Your First Song"
              onAction={() => navigate('/create')}
              secondaryActionLabel="Load Sample Songs"
              onSecondaryAction={restoreSampleSongs}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {recentSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  view="grid"
                  onShare={(s) => setShareSong(s)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Favourite Songs */}
        {songs.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500 fill-current" />
                <h3 className="font-serif text-xl font-semibold text-[#1E1038]">Favourite Songs</h3>
              </div>
              <Link
                to="/songs?favourites=true"
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                See favourites <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {favouriteSongs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
                Tap the heart icon on any song card to save your favourites here.
              </div>
            ) : (
              <div className="space-y-3">
                {favouriteSongs.slice(0, 3).map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    view="list"
                    onShare={(s) => setShareSong(s)}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <ShareSongModal
        song={shareSong}
        isOpen={Boolean(shareSong)}
        onClose={() => setShareSong(null)}
      />
    </AppLayout>
  );
}

