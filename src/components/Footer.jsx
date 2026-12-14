import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Music2, Share2, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Modal } from './Modal';
import { useToast } from '../hooks';

const INFO_CONTENT = {
  about: {
    title: 'About MelodyMe',
    subtitle: 'Your Story. Your Song. Your Melody.',
    body: 'MelodyMe is built on a simple belief: every person has a story worth singing. We help you turn cherished memories, inside jokes, milestones, and unspoken gratitude into bespoke musical gifts crafted around the people you love.',
  },
  contact: {
    title: 'Contact MelodyMe',
    subtitle: 'We would love to hear from you',
    body: 'Have a question about creating a personalised song gift, upcoming collaborations, or custom occasions? Reach out to our team at hello@melodyme.demo (frontend prototype placeholder).',
  },
  privacy: {
    title: 'Privacy Policy (Preview)',
    subtitle: 'Respecting your personal memories',
    body: 'In this frontend prototype, your stories, song drafts, and profile details stay strictly in local browser memory with no external transmission. When connected to the production Spring Boot & Supabase backend, personal stories will be encrypted and used solely to craft your song.',
  },
  terms: {
    title: 'Terms & Conditions (Preview)',
    subtitle: 'Gifting and personal use guidelines',
    body: 'MelodyMe personalised songs are intended for heartfelt personal gifting and celebration. This prototype demonstrates the complete frontend user journey prior to backend and AI synthesis integration.',
  },
};

export function Footer() {
  const [activeInfo, setActiveInfo] = useState(null);
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const handleHowItWorks = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSocialClick = (platform) => {
    showToast({
      variant: 'info',
      title: `MelodyMe on ${platform}`,
      message: `Follow @melodyme.music on ${platform} (demo social link).`,
    });
  };

  const info = activeInfo ? INFO_CONTENT[activeInfo] : null;

  return (
    <footer className="bg-[#13112B] text-violet-100 border-t border-violet-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo to="/" dark showTagline />
            <p className="text-sm text-violet-200/75 leading-relaxed max-w-sm">
              Transforming real memories and emotions into unforgettable personalised songs for the
              people who matter most.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="MelodyMe Instagram"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-violet-600 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('YouTube')}
                aria-label="MelodyMe YouTube"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-violet-600 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Youtube className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('TikTok')}
                aria-label="MelodyMe Music"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-violet-600 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Music2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('Share')}
                aria-label="Share MelodyMe"
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-violet-600 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-violet-200/80">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveInfo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleHowItWorks}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <Link to="/create" className="hover:text-white transition-colors">
                  Create Your Song
                </Link>
              </li>
              <li>
                <Link to="/songs" className="hover:text-white transition-colors">
                  My Songs
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              Support & Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-violet-200/80">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveInfo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveInfo('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveInfo('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-200/60">
          <p>© {new Date().getFullYear()} MelodyMe. All rights reserved.</p>
          <p>Frontend Prototype • Your Story. Your Song. Your Melody.</p>
        </div>
      </div>

      <Modal
        isOpen={Boolean(info)}
        onClose={() => setActiveInfo(null)}
        title={info?.title || ''}
        subtitle={info?.subtitle}
      >
        <p className="text-sm text-slate-600 leading-relaxed">{info?.body}</p>
      </Modal>
    </footer>
  );
}

