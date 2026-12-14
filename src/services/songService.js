import { INITIAL_MOCK_SONGS } from '../data/mockSongs';
import { buildGeneratedLyrics, pickCoverVariant } from '../utils/formatters';
import { simulateDelay } from './apiClient';

/**
 * Song Service (Frontend Demo Stub -> Future Spring Boot /api/v1/songs/*)
 *
 * Shared request DTO field contract:
 * - recipientName (string)
 * - relationship (string)
 * - occasion (string)
 * - memories (string)
 * - emotions (string[])
 * - language (string)
 * - genre (string)
 * - vocalPreference (string)
 */
export const songService = {
  async getAllSongs() {
    await simulateDelay(200);
    return INITIAL_MOCK_SONGS;
  },

  async createSongRequest(songPayload) {
    await simulateDelay(350);

    const requestDto = {
      recipientName: songPayload.recipientName,
      relationship: songPayload.relationship,
      occasion: songPayload.occasion,
      memories: songPayload.memories,
      emotions: songPayload.emotions,
      language: songPayload.language,
      genre: songPayload.genre,
      vocalPreference: songPayload.vocalPreference,
    };

    const lyrics = buildGeneratedLyrics(requestDto);
    const id = `song-${Date.now()}`;

    return {
      id,
      title: `A Song for ${requestDto.recipientName}`,
      ...requestDto,
      duration: '3:08',
      durationSeconds: 188,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Lyrics Ready',
      isFavourite: false,
      coverVariant: pickCoverVariant(requestDto.genre),
      lyrics,
    };
  },

  async generateSongAudio(songId) {
    await simulateDelay(300);
    return {
      songId,
      status: 'Completed',
      audioUrl: null,
    };
  },
};

