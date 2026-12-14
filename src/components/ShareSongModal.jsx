import React, { useState } from 'react';
import { Check, Copy, Gift, Mail, MessageCircle, Share2 } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlbumArtwork } from './AlbumArtwork';
import { useToast } from '../hooks';

export function ShareSongModal({ song, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  if (!song) return null;

  const shareUrl = `https://melodyme.demo/gift/${song.id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still demonstrate copy feedback
    }
    setCopied(true);
    showToast({
      variant: 'success',
      title: 'Gift link copied (Demo)',
      message: `Share link for "${song.title}" copied to clipboard.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChannelShare = (channel) => {
    showToast({
      variant: 'info',
      title: `${channel} Share Preview`,
      message: `In production, this opens a pre-filled ${channel} gift card for ${song.recipientName}.`,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Share Musical Gift"
      subtitle="Send this personalised song experience to someone special"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-violet-50/70 border border-violet-100">
          <AlbumArtwork
            title={song.title}
            recipientName={song.recipientName}
            occasion={song.occasion}
            variant={song.coverVariant}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-700 uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5" />
              {song.occasion} Gift
            </span>
            <h4 className="font-serif font-semibold text-[#1E1038] truncate">{song.title}</h4>
            <p className="text-xs text-slate-600">Dedicated to {song.recipientName}</p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Personalised Gift Link (Demo)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none"
            />
            <Button
              size="sm"
              variant={copied ? 'secondary' : 'primary'}
              icon={copied ? Check : Copy}
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => handleChannelShare('WhatsApp')}
            className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 p-3.5 text-xs font-medium text-slate-700 hover:border-violet-300 hover:bg-violet-50/50 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            WhatsApp
          </button>
          <button
            type="button"
            onClick={() => handleChannelShare('Email')}
            className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 p-3.5 text-xs font-medium text-slate-700 hover:border-violet-300 hover:bg-violet-50/50 transition-colors cursor-pointer"
          >
            <Mail className="w-5 h-5 text-violet-600" />
            Email Card
          </button>
          <button
            type="button"
            onClick={() => handleChannelShare('Social Story')}
            className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 p-3.5 text-xs font-medium text-slate-700 hover:border-violet-300 hover:bg-violet-50/50 transition-colors cursor-pointer"
          >
            <Share2 className="w-5 h-5 text-pink-600" />
            Social Card
          </button>
        </div>
      </div>
    </Modal>
  );
}

