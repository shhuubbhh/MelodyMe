import { simulateDelay } from './apiClient';

/**
 * Lyrics Service (Frontend Demo Stub -> Future Spring Boot /api/v1/songs/{id}/lyrics)
 */
export const lyricsService = {
  async saveLyrics(songId, lyrics) {
    await simulateDelay(250);
    return {
      songId,
      lyrics,
      updatedAt: new Date().toISOString(),
    };
  },

  async approveLyrics(songId) {
    await simulateDelay(250);
    return {
      songId,
      status: 'In Progress',
    };
  },

  async regenerateLyricsPlaceholder() {
    await simulateDelay(250);
    return {
      supported: false,
      message:
        'Demo mode: AI lyrics regeneration will be enabled once connected to the Spring Boot + OpenAI backend.',
    };
  },
};

