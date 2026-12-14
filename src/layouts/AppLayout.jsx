import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Plus } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { useAuth } from '../hooks';
import { getInitials } from '../utils/formatters';

export function AppLayout({ children, title, subtitle }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-[#FAFAFC]">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* App top bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200/80 glass-surface px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl text-[#1E1038] hover:bg-violet-50 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="lg:hidden">
              <BrandLogo to="/" size="sm" />
            </div>

            {title && (
              <div className="hidden lg:block min-w-0">
                <h1 className="font-serif text-lg font-semibold text-[#1E1038] truncate">
                  {title}
                </h1>
                {subtitle && <p className="text-xs text-slate-500 truncate">{subtitle}</p>}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Button size="sm" icon={Plus} onClick={() => navigate('/create')}>
              <span className="hidden sm:inline">Create New Song</span>
              <span className="sm:hidden">Create</span>
            </Button>
            <Link
              to="/profile"
              title="Profile & Preferences"
              className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 text-white text-xs font-bold flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
            >
              {getInitials(user?.fullName)}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24">
          {children}
        </main>
      </div>
    </div>
  );
}

