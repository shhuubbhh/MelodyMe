import { simulateDelay } from './apiClient';

/**
 * User Profile Service (Frontend Demo Stub -> Future Spring Boot /api/v1/users/me)
 */
export const userService = {
  async updateProfile(profileData) {
    await simulateDelay(250);
    return {
      ...profileData,
      updatedAt: new Date().toISOString(),
    };
  },

  async updatePreferences(preferences) {
    await simulateDelay(200);
    return {
      preferences,
    };
  },
};

