import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Camera,
  Edit3,
  Heart,
  LogOut,
  Save,
  X,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { SongCard } from '../components/SongCard';
import { ShareSongModal } from '../components/ShareSongModal';
import { LANGUAGES } from '../data/occasions';
import { useAuth, useSongs, useToast } from '../hooks';
import { getInitials } from '../utils/formatters';

export function ProfilePage() {
  const { user, updateProfile, updatePreferences, logout } = useAuth();
  const { songs } = useSongs();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [shareSong, setShareSong] = useState(null);

  const favouriteSongs = songs.filter((s) => s.isFavourite);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Name cannot be empty.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSaving(true);
    try {
      await updateProfile({ fullName: fullName.trim(), email: email.trim() });
      setEditing(false);
      showToast({
        variant: 'success',
        title: 'Profile updated',
        message: 'Your demo profile details have been updated.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePreferenceChange = async (key, value) => {
    await updatePreferences({ [key]: value });
    showToast({
      variant: 'success',
      title: 'Preference saved',
      message: 'Your account preferences were updated.',
    });
  };

  const handleLogout = async () => {
    await logout();
    showToast({
      variant: 'info',
      title: 'Signed out',
      message: 'You have been signed out of MelodyMe.',
    });
    navigate('/');
  };

  return (
    <AppLayout title="Profile" subtitle="Manage your account details, preferences, and favourites">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Card */}
        <section className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-white font-serif text-2xl font-bold flex items-center justify-center shadow-lg shadow-violet-500/20">
                  {getInitials(user?.fullName)}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    showToast({
                      variant: 'info',
                      title: 'Avatar Upload (Demo)',
                      message: 'Profile photo uploads will use Supabase Storage in production.',
                    })
                  }
                  aria-label="Change profile photo"
                  className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-white border border-slate-200 text-violet-700 flex items-center justify-center shadow-sm hover:bg-violet-50 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                  {user?.fullName}
                </h2>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {!editing && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Edit3}
                  onClick={() => {
                    setFullName(user?.fullName || '');
                    setEmail(user?.email || '');
                    setErrors({});
                    setEditing(true);
                  }}
                >
                  Edit Profile
                </Button>
              )}
              <Button variant="danger" size="sm" icon={LogOut} onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSaveProfile} className="pt-6 space-y-4 max-w-lg">
              <Input
                id="profile-name"
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={errors.fullName}
                required
              />
              <Input
                id="profile-email"
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                required
              />
              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" icon={Save} loading={saving}>
                  Save Profile
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  icon={X}
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-100 p-4">
                <p className="text-xs text-slate-500">Full Name</p>
                <p className="font-semibold text-[#1E1038] mt-1">{user?.fullName}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFAFC] border border-slate-100 p-4">
                <p className="text-xs text-slate-500">Email</p>
                <p className="font-semibold text-[#1E1038] mt-1">{user?.email}</p>
              </div>
            </div>
          )}
        </section>

        {/* Account Preferences */}
        <section className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-violet-600" />
            <h3 className="font-serif text-xl font-semibold text-[#1E1038]">
              Account Preferences
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <Select
              id="pref-language"
              label="Default Song Language"
              options={LANGUAGES}
              value={user?.preferences?.defaultLanguage || 'English'}
              onChange={(e) => handlePreferenceChange('defaultLanguage', e.target.value)}
            />

            <div className="space-y-3 pt-1">
              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#1E1038]">Song Ready Notifications</p>
                  <p className="text-xs text-slate-500">Notify me when a personalised track completes</p>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(user?.preferences?.giftReadyAlerts)}
                  onChange={(e) => handlePreferenceChange('giftReadyAlerts', e.target.checked)}
                  className="h-4 w-4 rounded text-violet-600 focus:ring-violet-500"
                />
              </label>

              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#1E1038]">Occasion Reminders</p>
                  <p className="text-xs text-slate-500">Helpful reminders before special dates</p>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(user?.preferences?.emailUpdates)}
                  onChange={(e) => handlePreferenceChange('emailUpdates', e.target.checked)}
                  className="h-4 w-4 rounded text-violet-600 focus:ring-violet-500"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Favourite Songs */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500 fill-current" />
            <h3 className="font-serif text-xl font-semibold text-[#1E1038]">
              Favourite Songs ({favouriteSongs.length})
            </h3>
          </div>

          {favouriteSongs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              You have no favourite songs yet. Tap the heart icon on any song to save it here.
            </div>
          ) : (
            <div className="space-y-3">
              {favouriteSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  view="list"
                  onShare={(s) => setShareSong(s)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <ShareSongModal
        song={shareSong}
        isOpen={Boolean(shareSong)}
        onClose={() => setShareSong(null)}
      />
    </AppLayout>
  );
}

