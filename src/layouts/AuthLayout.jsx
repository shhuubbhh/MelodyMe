import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Music2, Sparkles } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#FAFAFC]">
      {/* Left decorative brand panel */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#13112B] via-[#2D1657] to-[#4C1D95] text-white p-12 flex-col justify-between">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-violet-400/20 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <BrandLogo to="/" dark showTagline size="lg" />
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-violet-100">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            Personalised Musical Gifting
          </div>
          <h2 className="font-serif text-4xl font-semibold leading-tight">
            Every person has a story worth singing.
          </h2>
          <p className="text-sm text-violet-200/85 leading-relaxed">
            Turn unforgettable memories, favourite moments, and quiet feelings into a one-of-a-kind
            melody made exclusively for someone you love.
          </p>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-md flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0 shadow-md">
              <Music2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold">Frontend Demo Access</p>
              <p className="text-xs text-violet-200/80">
                Sign up or log in with any valid demo details to explore the dashboard and song
                wizard.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-violet-200/60">
          MelodyMe • Your Story. Your Song. Your Melody.
        </p>
      </div>

      {/* Right form column */}
      <div className="lg:col-span-7 flex flex-col justify-center px-4 sm:px-8 py-10">
        <div className="w-full max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="lg:hidden">
              <BrandLogo to="/" />
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-violet-700 transition-colors ml-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xl shadow-violet-950/5 space-y-6">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1038]">
                {title}
              </h1>
              {subtitle && <p className="text-sm text-slate-500 mt-1.5">{subtitle}</p>}
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

