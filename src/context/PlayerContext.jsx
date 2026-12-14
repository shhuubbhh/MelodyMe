import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSeconds, setProgressSeconds] = useState(0);

  useEffect(() => {
    if (!isPlaying || !currentSong) return undefined;

    const total = currentSong.durationSeconds || 180;
    const interval = setInterval(() => {
      setProgressSeconds((prev) => {
        if (prev + 1 >= total) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  const playSong = useCallback(
    (song) => {
      if (!song) return;
      if (currentSong?.id === song.id) {
        setIsPlaying((prev) => !prev);
      } else {
        setCurrentSong(song);
        setProgressSeconds(0);
        setIsPlaying(true);
      }
    },
    [currentSong]
  );

  const seekTo = useCallback((seconds) => {
    setProgressSeconds(Math.max(0, seconds));
  }, []);

  const stopPlayer = useCallback(() => {
    setIsPlaying(false);
    setCurrentSong(null);
    setProgressSeconds(0);
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        progressSeconds,
        playSong,
        seekTo,
        stopPlayer,
        setIsPlaying,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}

