import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Music2,
  RefreshCw,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyState';
import { useSongs, useToast } from '../hooks';
import { lyricsService } from '../services/lyricsService';

export function LyricsPreviewPage() {
  const { songId } = useParams();
  const navigate = useNavigate();
  const { getSongById, songs, updateSongLyrics, approveSongLyrics } = useSongs();
  const { showToast } = useToast();

  const song = getSongById(songId) || songs[0] || null;

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(song?.title || '');
  const [draftLyrics, setDraftLyrics] = useState(song?.lyrics || []);
  const [saving, setSaving] = useState(false);
  const [approving, setApproving] = useState(false);

  useEffect(() => {
    if (song) {
      setDraftTitle(song.title);
      setDraftLyrics(song.lyrics || []);
    }
  }, [song]);

  if (!song) {
    return (
      <AppLayout title="Lyrics Preview">
        <EmptyState
          title="Song not found"
          description="We could not locate this song draft. Create a new personalised song to preview its lyrics."
          actionLabel="Create Your Song"
          onAction={() => navigate('/create')}
        />
      </AppLayout>
    );
  }

  const handleLyricSectionChange = (index, value) => {
    setDraftLyrics((prev) =>
      prev.map((block, i) => (i === index ? { ...block, text: value } : block))
    );
  };

  const handleSaveChanges = async () => {
    setSaving(true);
    try {
      await updateSongLyrics(song.id, draftLyrics, draftTitle.trim() || song.title);
      setIsEditing(false);
      showToast({
        variant: 'success',
        title: 'Lyrics saved',
        message: 'Your personalised lyrics edits have been saved locally.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setDraftTitle(song.title);
    setDraftLyrics(song.lyrics || []);
    setIsEditing(false);
  };

  const handleRegeneratePlaceholder = async () => {
    const res = await lyricsService.regenerateLyricsPlaceholder();
    showToast({
      variant: 'info',
      title: 'Regenerate Lyrics (Placeholder)',
      message: res.message,
    });
  };

  const handleApproveLyrics = async () => {
    setApproving(true);
    try {
      if (isEditing) {
        await updateSongLyrics(song.id, draftLyrics, draftTitle.trim() || song.title);
        setIsEditing(false);
      }
      await approveSongLyrics(song.id);
      navigate(`/generate/${song.id}`);
    } finally {
      setApproving(false);
    }
  };

  return (
    <AppLayout
      title="Lyrics Preview"
      subtitle="Review, refine, and approve your personalised lyrics"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/songs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-violet-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to My Songs
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-xs font-medium text-violet-800">
            <Sparkles className="w-3.5 h-3.5" />
            Sample AI Lyrics Draft (Demo)
          </span>
        </div>

        {/* Header Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#1E1038] via-[#2D1657] to-[#4C1D95] text-white p-6 sm:p-8 shadow-xl shadow-violet-950/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={song.status} />
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15">
                  {song.occasion}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15">
                  {song.genre} • {song.vocalPreference}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                {isEditing ? draftTitle : song.title}
              </h2>
              <p className="text-sm text-violet-200">
                Written for <strong className="text-white">{song.recipientName}</strong> (
                {song.relationship}) • {song.language}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {!isEditing ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/10! text-white! border-white/25! hover:bg-white/20!"
                    icon={Edit3}
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Lyrics
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/10! text-white! border-white/25! hover:bg-white/20!"
                    icon={RefreshCw}
                    onClick={handleRegeneratePlaceholder}
                  >
                    Regenerate Lyrics
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/10! text-white! border-white/25! hover:bg-white/20!"
                    icon={X}
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    icon={Save}
                    loading={saving}
                    onClick={handleSaveChanges}
                  >
                    Save Changes
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Lyrics Sheet */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
          {isEditing && (
            <Input
              id="song-title-edit"
              label="Song Title"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="Give your song a memorable title"
            />
          )}

          <div className="space-y-6">
            {(isEditing ? draftLyrics : song.lyrics || []).map((block, idx) => (
              <div
                key={`${block.section}-${idx}`}
                className="rounded-2xl bg-[#FAFAFC] border border-slate-200/70 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <Music2 className="w-4 h-4 text-violet-600" />
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
                    {block.section}
                  </span>
                </div>

                {isEditing ? (
                  <textarea
                    rows={4}
                    value={block.text}
                    onChange={(e) => handleLyricSectionChange(idx, e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#13112B] leading-relaxed focus:outline-none focus:ring-2 focus:border-violet-500 focus:ring-violet-200"
                  />
                ) : (
                  <p className="font-serif text-base sm:text-lg text-[#1E1038] leading-relaxed whitespace-pre-line">
                    {block.text}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Happy with the words? Approve your lyrics to begin creating the melody.
            </p>
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
              {isEditing && (
                <Button variant="secondary" icon={Save} loading={saving} onClick={handleSaveChanges}>
                  Save Changes
                </Button>
              )}
              <Button
                size="lg"
                icon={CheckCircle2}
                loading={approving}
                onClick={handleApproveLyrics}
              >
                Approve Lyrics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

