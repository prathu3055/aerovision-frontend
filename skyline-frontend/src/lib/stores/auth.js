import { writable } from 'svelte/store';
import { login as apiLogin, logout as apiLogout } from '../api/auth.js';

const STORAGE_KEY = 'skyline_admin_session';

function readStoredSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function createAuthStore() {
  const stored = readStoredSession();
  const { subscribe, set } = writable({
    user: stored?.user ?? null,
    token: stored?.token ?? null,
    isAuthenticated: Boolean(stored?.token)
  });

  return {
    subscribe,

    async login(email, password) {
      const { token, user } = await apiLogin(email, password);
      const session = { token, user };
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      }
      set({ user, token, isAuthenticated: true });
      return user;
    },

    async logout() {
      await apiLogout();
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(STORAGE_KEY);
      }
      set({ user: null, token: null, isAuthenticated: false });
    }
  };
}

export const authStore = createAuthStore();
