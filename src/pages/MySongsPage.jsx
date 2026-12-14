import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowUpDown,
  Heart,
  LayoutGrid,
  List,
  Plus,
  Search,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { SongCard } from '../components/SongCard';
import { EmptyState } from '../components/EmptyState';
import { Button } from '../components/Button';
import { ShareSongModal } from '../components/ShareSongModal';
import { useSongs } from '../hooks';
import { WIZARD_OCCASIONS } from '../data/occasions';

export function MySongsPage() {
  const { songs, restoreSampleSongs } = useSongs();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [occasionFilter, setOccasionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [onlyFavourites, setOnlyFavourites] = useState(
    searchParams.get('favourites') === 'true'
  );
  const [viewMode, setViewMode] = useState('grid');
  const [shareSong, setShareSong] = useState(null);

  const occasionOptions = useMemo(() => {
    const fromSongs = songs.map((s) => s.occasion);
    return ['All', ...Array.from(new Set([...WIZARD_OCCASIONS, ...fromSongs]))];
  }, [songs]);

  const filteredSongs = useMemo(() => {
    return songs
      .filter((song) => {
        if (onlyFavourites && !song.isFavourite) return false;
        if (occasionFilter !== 'All' && song.occasion !== occasionFilter) return false;
        if (statusFilter !== 'All' && song.status !== statusFilter) return false;

        if (query.trim()) {
          const q = query.trim().toLowerCase();
          const haystack = `${song.title} ${song.recipientName} ${song.occasion} ${song.genre}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const da = new Date(a.createdAt || 0).getTime();
        const db = new Date(b.createdAt || 0).getTime();
        return sortOrder === 'newest' ? db - da : da - db;
      });
  }, [songs, onlyFavourites, occasionFilter, statusFilter, query, sortOrder]);

  return (
    <AppLayout
      title="My Songs"
      subtitle="Your personal library of bespoke musical gifts"
    >
      <div className="space-y-6">
        {/* Header & Filter Bar */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by song title, recipient, occasion, or genre..."
                className="w-full rounded-xl border border-slate-200 bg-[#FAFAFC] pl-10 pr-4 py-2.5 text-sm text-[#13112B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-violet-500 focus:ring-violet-200"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Favourites Toggle */}
              <button
                type="button"
                onClick={() => setOnlyFavourites((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  onlyFavourites
                    ? 'bg-pink-50 border-pink-200 text-pink-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-pink-200'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${onlyFavourites ? 'fill-current' : ''}`} />
                Favourites
              </button>

              {/* View Mode Toggle */}
              <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-[#FAFAFC]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-violet-700 shadow-2xs'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white text-violet-700 shadow-2xs'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Occasion
              </label>
              <select
                value={occasionFilter}
                onChange={(e) => setOccasionFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#13112B] focus:outline-none focus:ring-2 focus:ring-violet-200"
              >
                {occasionOptions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ === 'All' ? 'All Occasions' : occ}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#13112B] focus:outline-none focus:ring-2 focus:ring-violet-200"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Lyrics Ready">Lyrics Ready</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Sort By
              </label>
              <div className="relative">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#13112B] focus:outline-none focus:ring-2 focus:ring-violet-200"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>
            Showing <strong className="text-[#1E1038]">{filteredSongs.length}</strong> of{' '}
            {songs.length} songs
          </span>
          {(query || occasionFilter !== 'All' || statusFilter !== 'All' || onlyFavourites) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOccasionFilter('All');
                setStatusFilter('All');
                setOnlyFavourites(false);
              }}
              className="font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Songs Grid / List */}
        {songs.length === 0 ? (
          <EmptyState
            title="No songs in your library yet"
            description="Create a personalised song for someone special or restore the sample collection."
            actionLabel="Create New Song"
            onAction={() => navigate('/create')}
            secondaryActionLabel="Restore Sample Songs"
            onSecondaryAction={restoreSampleSongs}
          />
        ) : filteredSongs.length === 0 ? (
          <EmptyState
            title="No matching songs found"
            description="Try adjusting your search or filter selections."
            actionLabel="Clear Filters"
            onAction={() => {
              setQuery('');
              setOccasionFilter('All');
              setStatusFilter('All');
              setOnlyFavourites(false);
            }}
            secondaryActionLabel="Create New Song"
            onSecondaryAction={() => navigate('/create')}
          />
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                view="grid"
                onShare={(s) => setShareSong(s)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                view="list"
                onShare={(s) => setShareSong(s)}
              />
            ))}
          </div>
        )}

        {songs.length > 0 && (
          <div className="pt-4 flex justify-center">
            <Button variant="secondary" icon={Plus} onClick={() => navigate('/create')}>
              Create Another Song
            </Button>
          </div>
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

