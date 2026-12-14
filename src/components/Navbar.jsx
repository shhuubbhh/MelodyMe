import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { useAuth } from '../hooks';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSignedIn, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-violet-100/80 glass-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <BrandLogo to="/" />

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-violet-700 transition-colors">
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="hover:text-violet-700 transition-colors cursor-pointer"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('occasions')}
            className="hover:text-violet-700 transition-colors cursor-pointer"
          >
            Explore Occasions
          </button>
          <Link to="/songs" className="hover:text-violet-700 transition-colors">
            My Songs
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {isSignedIn ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-semibold text-violet-900 hover:text-violet-700 px-3 py-2 rounded-xl hover:bg-violet-50 transition-colors"
              >
                Dashboard ({user.fullName.split(' ')[0]})
              </Link>
              <Button size="sm" icon={Sparkles} onClick={() => navigate('/create')}>
                Create Your Song
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-[#1E1038] hover:text-violet-700 px-4 py-2 rounded-xl hover:bg-violet-50 transition-colors"
              >
                Login
              </Link>
              <Button size="sm" icon={Sparkles} onClick={() => navigate('/signup')}>
                Get Started
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-xl text-[#1E1038] hover:bg-violet-50 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-violet-100 bg-white px-4 py-5 space-y-3 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-800"
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-800 cursor-pointer"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('occasions')}
            className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-800 cursor-pointer"
          >
            Explore Occasions
          </button>
          <Link
            to="/songs"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-800"
          >
            My Songs
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-800"
          >
            Dashboard
          </Link>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {!isSignedIn && (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/login');
                }}
              >
                Login
              </Button>
            )}
            <Button
              className="w-full"
              icon={Sparkles}
              onClick={() => {
                setMobileOpen(false);
                navigate(isSignedIn ? '/create' : '/signup');
              }}
            >
              {isSignedIn ? 'Create Your Song' : 'Get Started'}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

