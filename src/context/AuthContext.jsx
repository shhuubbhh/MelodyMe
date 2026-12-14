import React, { createContext, useCallback, useContext, useState } from 'react';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

const AuthContext = createContext(null);

const DEFAULT_DEMO_USER = {
  id: 'user-demo-01',
  fullName: 'Rohan Sharma',
  email: 'rohan.sharma@melodyme.demo',
  avatarUrl: null,
  preferences: {
    defaultLanguage: 'English',
    emailUpdates: true,
    giftReadyAlerts: true,
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DEFAULT_DEMO_USER);
  const [isSignedIn, setIsSignedIn] = useState(false);

  const login = useCallback(async ({ email, rememberMe }) => {
    const response = await authService.login({ email, rememberMe });
    setUser(response.user);
    setIsSignedIn(true);
    return response.user;
  }, []);

  const signup = useCallback(async ({ fullName, email }) => {
    const response = await authService.signup({ fullName, email });
    setUser(response.user);
    setIsSignedIn(true);
    return response.user;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setIsSignedIn(false);
    setUser(DEFAULT_DEMO_USER);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const saved = await userService.updateProfile(updates);
    setUser((prev) => ({
      ...prev,
      fullName: saved.fullName ?? prev.fullName,
      email: saved.email ?? prev.email,
    }));
    return saved;
  }, []);

  const updatePreferences = useCallback(async (preferences) => {
    const saved = await userService.updatePreferences(preferences);
    setUser((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...saved.preferences },
    }));
    return saved;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isSignedIn,
        login,
        signup,
        logout,
        updateProfile,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

