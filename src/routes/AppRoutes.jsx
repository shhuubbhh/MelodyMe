import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { SignUpPage } from '../pages/SignUpPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CreateSongPage } from '../pages/CreateSongPage';
import { LyricsPreviewPage } from '../pages/LyricsPreviewPage';
import { SongGenerationPage } from '../pages/SongGenerationPage';
import { MySongsPage } from '../pages/MySongsPage';
import { SongDetailsPage } from '../pages/SongDetailsPage';
import { ProfilePage } from '../pages/ProfilePage';
import { NotFoundPage } from '../pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/create" element={<CreateSongPage />} />
        <Route path="/lyrics" element={<LyricsPreviewPage />} />
        <Route path="/lyrics/:songId" element={<LyricsPreviewPage />} />
        <Route path="/generate" element={<SongGenerationPage />} />
        <Route path="/generate/:songId" element={<SongGenerationPage />} />
        <Route path="/songs" element={<MySongsPage />} />
        <Route path="/songs/:songId" element={<SongDetailsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

