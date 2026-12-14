import { simulateDelay } from './apiClient';

/**
 * Auth Service (Frontend Demo Stub -> Future Spring Boot /api/v1/auth/*)
 */
export const authService = {
  async login({ email, rememberMe }) {
    await simulateDelay(350);
    const derivedName = email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      user: {
        id: 'user-demo-01',
        fullName: derivedName || 'Rohan Sharma',
        email,
        avatarUrl: null,
        preferences: {
          defaultLanguage: 'English',
          emailUpdates: true,
          giftReadyAlerts: true,
        },
      },
      rememberMe: Boolean(rememberMe),
      token: 'demo-session-token',
    };
  },

  async signup({ fullName, email }) {
    await simulateDelay(400);
    return {
      user: {
        id: `user-${Date.now()}`,
        fullName,
        email,
        avatarUrl: null,
        preferences: {
          defaultLanguage: 'English',
          emailUpdates: true,
          giftReadyAlerts: true,
        },
      },
      token: 'demo-session-token',
    };
  },

  async requestPasswordReset({ email }) {
    await simulateDelay(350);
    return {
      success: true,
      message: `If an account exists for ${email}, a demo reset notice has been prepared.`,
    };
  },

  async logout() {
    await simulateDelay(150);
    return { success: true };
  },
};

