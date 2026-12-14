import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { SongsProvider } from './context/SongsContext';
import { PlayerProvider } from './context/PlayerContext';
import { AppRoutes } from './routes/AppRoutes';
import { ToastContainer } from './components/ToastContainer';
import { MiniPlayerBar } from './components/MiniPlayerBar';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <SongsProvider>
            <PlayerProvider>
              <AppRoutes />
              <MiniPlayerBar />
              <ToastContainer />
            </PlayerProvider>
          </SongsProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

