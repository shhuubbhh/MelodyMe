import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Cake,
  Disc3,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Headphones,
  MessageSquareHeart,
  Music,
  Music2,
  Pause,
  Play,
  Quote,
  Share2,
  Sparkles,
  Stars,
  Users,
  Wand2,
} from 'lucide-react';
import { MarketingLayout } from '../layouts/MarketingLayout';
import { Button } from '../components/Button';
import { AlbumArtwork } from '../components/AlbumArtwork';
import { AudioPlayer } from '../components/AudioPlayer';
import { LANDING_OCCASIONS, SAMPLE_TESTIMONIALS } from '../data/occasions';
import { FEATURED_DEMO_SONG } from '../data/mockSongs';
import { usePlayer } from '../hooks';

const OCCASION_ICONS = {
  birthday: Cake,
  anniversary: Heart,
  wedding: Stars,
  'valentines-day': HeartHandshake,
  friendship: Users,
  'mothers-day': Sparkles,
  'fathers-day': Music,
  graduation: GraduationCap,
  'just-because': Gift,
  'other-special-moments': Music2,
};

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Tell Us Your Story',
    description:
      'Share their name, your relationship, cherished memories, inside jokes, and the emotions you want captured.',
    icon: MessageSquareHeart,
  },
  {
    step: '02',
    title: 'Create Your Melody',
    description:
      'Choose a language, music genre, and vocal style to transform your personal story into bespoke lyrics and music.',
    icon: Wand2,
  },
  {
    step: '03',
    title: 'Gift the Song',
    description:
      'Preview your finished track, save it to your library, and share an unforgettable musical surprise.',
    icon: Gift,
  },
];

const WHY_MELODYME_ITEMS = [
  {
    title: 'Personalised Lyrics',
    description: 'Every verse is woven around real names, dates, and moments only the two of you share.',
    icon: MessageSquareHeart,
  },
  {
    title: 'Your Own Memories & Emotions',
    description: 'From nostalgic road trips to quiet gratitude, your feelings guide every line.',
    icon: Heart,
  },
  {
    title: 'Multiple Music Genres',
    description: 'Acoustic, Pop, Bollywood, Classical, R&B, Folk, and more across 10+ languages.',
    icon: Headphones,
  },
  {
    title: 'A Unique Gift Experience',
    description: 'Far more meaningful than flowers or gift cards—a keepsake they can replay forever.',
    icon: Gift,
  },
  {
    title: 'Easy Sharing',
    description: 'Deliver your song with album cover art and a dedicated gift link in seconds.',
    icon: Share2,
  },
  {
    title: 'Made Especially for Someone',
    description: 'Crafted for an audience of one—no generic templates or borrowed lyrics.',
    icon: Sparkles,
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const { currentSong, isPlaying, playSong } = usePlayer();
  const isDemoPlaying = currentSong?.id === FEATURED_DEMO_SONG.id && isPlaying;

  const handleOccasionSelect = (occasionName) => {
    const mapped = occasionName === 'Other Special Moments' ? 'Other' : occasionName;
    navigate(`/create?occasion=${encodeURIComponent(mapped)}`);
  };

  return (
    <MarketingLayout>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#13112B] via-[#1E1038] to-[#2D1657] text-white">
        {/* Soft ambient glows */}
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-violet-600/25 blur-3xl pointer-events-none" />
        <div className="absolute top-24 -right-24 w-96 h-96 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-violet-100 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                <span>Your Story. Your Song. Your Melody.</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight">
                Turn Your Beautiful Memories Into Music.
              </h1>

              <p className="text-base sm:text-lg text-violet-100/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Create a one-of-a-kind personalised song for someone special. Their name, your
                memories, your emotions — transformed into a melody they&apos;ll never forget.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
                <Button size="lg" icon={Sparkles} onClick={() => navigate('/create')}>
                  Create Your Song
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10! text-white! border-white/25! hover:bg-white/20!"
                  onClick={() =>
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Explore How It Works
                </Button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-violet-200/80">
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-current" />
                  10+ Languages & Genres
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Music2 className="w-3.5 h-3.5 text-violet-300" />
                  Custom Lyrics & Vocals
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 text-pink-300" />
                  Ready to Share as a Gift
                </span>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative max-w-md mx-auto">
                {/* Floating musical badges */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-dark border border-white/15 shadow-xl absolute -top-6 -left-8 z-20 animate-float-slow">
                  <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                    <Music className="w-4 h-4 text-white" />
                  </span>
                  <div>
                    <p className="text-[11px] text-violet-200">Emotion</p>
                    <p className="text-xs font-semibold text-white">Romantic • Nostalgic</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-dark border border-white/15 shadow-xl absolute -bottom-5 -right-6 z-20 animate-float-delayed">
                  <span className="h-8 w-8 rounded-xl bg-white/15 flex items-center justify-center">
                    <Disc3 className={`w-4 h-4 text-pink-300 ${isDemoPlaying ? 'animate-spin-slow' : ''}`} />
                  </span>
                  <div>
                    <p className="text-[11px] text-violet-200">Dedication</p>
                    <p className="text-xs font-semibold text-white">Made for Ananya</p>
                  </div>
                </div>

                {/* Main Hero Album & Player Card */}
                <div className="rounded-3xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xl shadow-2xl shadow-black/40 space-y-5">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-5">
                      <AlbumArtwork
                        title={FEATURED_DEMO_SONG.title}
                        recipientName={FEATURED_DEMO_SONG.recipientName}
                        occasion={FEATURED_DEMO_SONG.occasion}
                        variant={FEATURED_DEMO_SONG.coverVariant}
                        size="md"
                        spinning={isDemoPlaying}
                      />
                    </div>
                    <div className="col-span-7 space-y-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/30 text-[11px] font-semibold text-pink-200">
                        <Heart className="w-3 h-3 fill-current" />
                        Anniversary Gift
                      </span>
                      <h3 className="font-serif text-xl font-semibold leading-snug">
                        {FEATURED_DEMO_SONG.title}
                      </h3>
                      <p className="text-xs text-violet-200/85">
                        For <strong className="text-white">{FEATURED_DEMO_SONG.recipientName}</strong>{' '}
                        • {FEATURED_DEMO_SONG.genre} • {FEATURED_DEMO_SONG.vocalPreference}
                      </p>
                    </div>
                  </div>

                  <AudioPlayer song={FEATURED_DEMO_SONG} dark compact />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-100/80 px-3.5 py-1 rounded-full">
              How It Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
              From Cherished Memory to Personal Song in Three Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              No musical background needed. Simply share what makes your bond special and we help
              shape it into music.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl bg-white border border-slate-200/80 p-7 shadow-sm hover:shadow-xl hover:shadow-violet-950/5 hover:-translate-y-1 transition-all duration-300 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-violet-100 to-pink-100 text-violet-700 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-violet-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1E1038]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OCCASIONS SECTION */}
      <section id="occasions" className="py-20 sm:py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-100/80 px-3.5 py-1 rounded-full">
                Explore Occasions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
                A Song for Every Milestone & Quiet Moment
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Choose an occasion to start crafting a personalised melody tailored to the moment.
              </p>
            </div>
            <Button variant="secondary" iconRight={ArrowRight} onClick={() => navigate('/create')}>
              Start Creating
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LANDING_OCCASIONS.map((occasion) => {
              const Icon = OCCASION_ICONS[occasion.id] || Music2;
              return (
                <button
                  key={occasion.id}
                  type="button"
                  onClick={() => handleOccasionSelect(occasion.name)}
                  className="group text-left rounded-2xl border border-slate-200/80 bg-[#FAFAFC] hover:bg-white p-5 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-950/5 transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`h-10 w-10 rounded-xl bg-gradient-to-br ${occasion.accent} text-violet-700 flex items-center justify-center group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {occasion.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-100 text-violet-800">
                          {occasion.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-base font-semibold text-[#1E1038] group-hover:text-violet-700 transition-colors">
                      {occasion.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{occasion.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 opacity-80 group-hover:opacity-100">
                    Create song <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIENCE */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-[#F5F3FF]/70 to-[#FAFAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-100 px-3.5 py-1 rounded-full">
              Featured Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
              Hear How a Memory Feels as a Song
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Preview a sample MelodyMe creation complete with custom album artwork, lyrics, and
              interactive demo player.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-violet-100 shadow-2xl shadow-violet-950/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 max-w-xs mx-auto w-full">
              <AlbumArtwork
                title={FEATURED_DEMO_SONG.title}
                recipientName={FEATURED_DEMO_SONG.recipientName}
                occasion={FEATURED_DEMO_SONG.occasion}
                variant={FEATURED_DEMO_SONG.coverVariant}
                size="lg"
                spinning={isDemoPlaying}
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-800">
                    {FEATURED_DEMO_SONG.occasion}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-700">
                    {FEATURED_DEMO_SONG.genre} • {FEATURED_DEMO_SONG.vocalPreference}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Duration: {FEATURED_DEMO_SONG.duration}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1038]">
                  {FEATURED_DEMO_SONG.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Personalised for <strong className="text-[#13112B]">{FEATURED_DEMO_SONG.recipientName}</strong>{' '}
                  ({FEATURED_DEMO_SONG.relationship})
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-200/80 p-4 text-sm text-slate-600 italic leading-relaxed">
                &ldquo;{FEATURED_DEMO_SONG.lyrics[1].text.replace(/\n/g, ' / ')}&rdquo;
              </div>

              <AudioPlayer song={FEATURED_DEMO_SONG} />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Button
                  variant="secondary"
                  icon={isDemoPlaying ? Pause : Play}
                  onClick={() => playSong(FEATURED_DEMO_SONG)}
                >
                  {isDemoPlaying ? 'Pause Demo Preview' : 'Play Demo Preview'}
                </Button>
                <Button iconRight={ArrowRight} onClick={() => navigate('/create')}>
                  Make One Like This
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY MELODYME */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-100/80 px-3.5 py-1 rounded-full">
              Why MelodyMe?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
              Designed for Heartfelt Moments, Not Generic Playlists
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_MELODYME_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-6 hover:bg-white hover:border-violet-200 hover:shadow-md transition-all space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E1038]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (PLACEHOLDER STORIES) */}
      <section className="py-20 sm:py-24 bg-[#FAFAFC] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-100/80 px-3.5 py-1 rounded-full">
              Stories & Reactions (Sample Previews)
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1038]">
              Moments Worth Replaying Forever
            </h2>
            <p className="text-xs text-slate-500">
              Illustrative sample stories demonstrating how MelodyMe gifts are experienced.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-slate-200/80 p-7 shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Quote className="w-7 h-7 text-violet-300" />
                  <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E1038]">{item.author}</p>
                    <p className="text-xs text-slate-500">{item.context}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-[#13112B] via-[#2D1657] to-[#4C1D95] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-violet-100">
            <Music2 className="w-3.5 h-3.5 text-pink-300" />
            Ready in minutes
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
            Someone You Love Deserves Their Own Song.
          </h2>
          <p className="text-sm sm:text-base text-violet-100/80 max-w-xl mx-auto">
            Start with a name and a favourite memory—and turn it into a melody they will treasure
            for years.
          </p>
          <div className="pt-2">
            <Button size="lg" icon={Sparkles} onClick={() => navigate('/create')}>
              Create Their Melody
            </Button>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}

