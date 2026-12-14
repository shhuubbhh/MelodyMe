import React, { createContext, useCallback, useContext, useState } from 'react';
import { INITIAL_MOCK_SONGS } from '../data/mockSongs';
import { songService } from '../services/songService';
import { lyricsService } from '../services/lyricsService';

const SongsContext = createContext(null);

export function SongsProvider({ children }) {
  const [songs, setSongs] = useState(INITIAL_MOCK_SONGS);

  const createSong = useCallback(async (payload) => {
    const newSong = await songService.createSongRequest(payload);
    setSongs((prev) => [newSong, ...prev]);
    return newSong;
  }, []);

  const updateSongLyrics = useCallback(async (songId, updatedLyrics, updatedTitle) => {
    await lyricsService.saveLyrics(songId, updatedLyrics);
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId
          ? {
              ...song,
              lyrics: updatedLyrics,
              ...(updatedTitle ? { title: updatedTitle } : {}),
            }
          : song
      )
    );
  }, []);

  const approveSongLyrics = useCallback(async (songId) => {
    await lyricsService.approveLyrics(songId);
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId ? { ...song, status: 'In Progress' } : song
      )
    );
  }, []);

  const completeSongGeneration = useCallback(async (songId) => {
    await songService.generateSongAudio(songId);
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId ? { ...song, status: 'Completed' } : song
      )
    );
  }, []);

  const toggleFavourite = useCallback((songId) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId ? { ...song, isFavourite: !song.isFavourite } : song
      )
    );
  }, []);

  const getSongById = useCallback(
    (songId) => songs.find((song) => song.id === songId) || null,
    [songs]
  );

  const clearSongs = useCallback(() => {
    setSongs([]);
  }, []);

  const restoreSampleSongs = useCallback(() => {
    setSongs(INITIAL_MOCK_SONGS);
  }, []);

  return (
    <SongsContext.Provider
      value={{
        songs,
        createSong,
        updateSongLyrics,
        approveSongLyrics,
        completeSongGeneration,
        toggleFavourite,
        getSongById,
        clearSongs,
        restoreSampleSongs,
      }}
    >
      {children}
    </SongsContext.Provider>
  );
}

export function useSongs() {
  const context = useContext(SongsContext);
  if (!context) {
    throw new Error('useSongs must be used within a SongsProvider');
  }
  return context;
}

