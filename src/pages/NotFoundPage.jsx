import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Music2 } from 'lucide-react';
import { MarketingLayout } from '../layouts/MarketingLayout';
import { Button } from '../components/Button';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <MarketingLayout>
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
          <Music2 className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-4xl font-semibold text-[#1E1038]">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          This note drifted off key. Let&apos;s bring you back to MelodyMe.
        </p>
        <div className="flex justify-center gap-3">
          <Button icon={Home} onClick={() => navigate('/')}>
            Back to Home
          </Button>
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            Open Dashboard
          </Button>
        </div>
      </div>
    </MarketingLayout>
  );
}

