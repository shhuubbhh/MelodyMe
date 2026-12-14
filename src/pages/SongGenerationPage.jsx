import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Disc3, Sparkles } from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { AlbumArtwork } from '../components/AlbumArtwork';
import { Waveform } from '../components/Waveform';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { useSongs, useToast } from '../hooks';

const STAGES = [
  { threshold: 0, message: 'Preparing your story.' },
  { threshold: 30, message: 'Creating your melody.' },
  { threshold: 65, message: 'Bringing your song to life.' },
  { threshold: 100, message: 'Your song is ready!' },
];

export function SongGenerationPage() {
  const { songId } = useParams();
  const navigate = useNavigate();
  const { getSongById, songs, completeSongGeneration } = useSongs();
  const { showToast } = useToast();

  const song = getSongById(songId) || songs[0] || null;
  const [progress, setProgress] = useState(song?.status === 'Completed' ? 100 : 5);
  const [isDone, setIsDone] = useState(song?.status === 'Completed');

  useEffect(() => {
    if (!song) return undefined;
    if (song.status === 'Completed') {
      setProgress(100);
      setIsDone(true);
      return undefined;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 5);
      });
    }, 240);

    return () => clearInterval(interval);
  }, [song?.id]);

  useEffect(() => {
    if (!song || isDone || progress < 100) return;

    let active = true;
    completeSongGeneration(song.id).then(() => {
      if (!active) return;
      setIsDone(true);
      showToast({
        variant: 'success',
        title: 'Your song is ready! (Demo)',
        message: `"${song.title}" has been added to your completed songs library.`,
      });
    });

    return () => {
      active = false;
    };
  }, [progress, isDone, song, completeSongGeneration, showToast]);

  if (!song) {
    return (
      <AppLayout title="Song Studio">
        <EmptyState
          title="No active song request"
          description="Create a new song to experience the MelodyMe studio progress screen."
          actionLabel="Create Your Song"
          onAction={() => navigate('/create')}
        />
      </AppLayout>
    );
  }

  const currentStage =
    [...STAGES].reverse().find((stage) => progress >= stage.threshold) || STAGES[0];

  return (
    <AppLayout
      title="Song Creation Studio"
      subtitle="Simulated melody generation preview"
    >
      <div className="max-w-2xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-b from-[#13112B] via-[#1E1038] to-[#2D1657] text-white p-7 sm:p-10 shadow-2xl shadow-violet-950/25 border border-violet-500/20 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-violet-100">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            Frontend Demo Simulation (No live AI audio call)
          </div>

          {/* Album Art Placeholder */}
          <div className="max-w-[220px] mx-auto relative">
            <AlbumArtwork
              title={song.title}
              recipientName={song.recipientName}
              occasion={song.occasion}
              variant={song.coverVariant}
              size="lg"
              spinning={!isDone}
            />
            {isDone && (
              <div className="absolute -bottom-3 -right-3 h-11 w-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border-4 border-[#1E1038]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              {currentStage.message}
            </h2>
            <p className="text-sm text-violet-200/80">
              {song.title} • For <strong className="text-white">{song.recipientName}</strong> (
              {song.genre})
            </p>
          </div>

          {/* Animated Waveform */}
          <div className="rounded-2xl bg-white/10 border border-white/10 p-5 backdrop-blur-md">
            <Waveform
              seed={song.id}
              bars={34}
              heightClass="h-14"
              progress={progress / 100}
              isPlaying={!isDone}
              dark
            />
          </div>

          {/* Progress Bar + Stage Checklist */}
          <div className="space-y-4 text-left">
            <div className="flex items-center justify-between text-xs font-semibold text-violet-200">
              <span className="inline-flex items-center gap-1.5">
                <Disc3 className={`w-4 h-4 ${!isDone ? 'animate-spin-slow' : ''}`} />
                {isDone ? 'Complete' : 'Composing demo track...'}
              </span>
              <span>{progress}%</span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {STAGES.map((stage) => {
                const reached = progress >= stage.threshold;
                return (
                  <div
                    key={stage.message}
                    className={`rounded-xl px-3 py-2 text-[11px] font-medium border transition-colors ${
                      reached
                        ? 'bg-white/15 border-pink-400/40 text-white'
                        : 'bg-white/5 border-white/10 text-violet-200/50'
                    }`}
                  >
                    {stage.message}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            {isDone ? (
              <>
                <Button
                  size="lg"
                  iconRight={ArrowRight}
                  onClick={() => navigate(`/songs/${song.id}`)}
                >
                  Open Your Song
                </Button>
                <Link to="/songs">
                  <Button
                    variant="outline"
                    className="bg-white/10! text-white! border-white/25! hover:bg-white/20!"
                  >
                    Go to My Songs
                  </Button>
                </Link>
              </>
            ) : (
              <p className="text-xs text-violet-200/70">
                Simulated progress takes a few seconds to complete...
              </p>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

