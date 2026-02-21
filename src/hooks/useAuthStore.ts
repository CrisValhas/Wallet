import { create } from 'zustand';
import type { UserDto } from '../types';
import { authApi } from '../services/api';

/** Reads the partner slug from the current URL path (e.g. /santander/login → "santander") */
const slugFromUrl = (): string => {
  const m = window.location.pathname.match(/^\/([^/]+)\//);
  return m ? m[1] : 'default';
};

interface AuthStore {
  user: UserDto | null;
  accessToken: string | null;
  /** URL slug of the partner the user authenticated against (e.g. "santander") */
  partnerSlug: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;   // true while restoring session from localStorage
  loading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, partnerId?: string) => Promise<void>;
  logout: () => void;
  initFromStorage: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  accessToken: null,
  partnerSlug: null,
  isAuthenticated: false,
  isInitializing: true,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const data = await authApi.login(email, password);
      const slug = slugFromUrl();
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('partnerSlug', slug);
      set({ user: data.user, accessToken: data.accessToken, partnerSlug: slug, isAuthenticated: true });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })
        ?.response?.data?.error ?? 'Error al iniciar sesión';
      set({ error: msg });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  register: async (email, password, partnerId) => {
    set({ loading: true, error: null });
    try {
      const data = await authApi.register(email, password, partnerId);
      const slug = slugFromUrl();
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('partnerSlug', slug);
      set({ user: data.user, accessToken: data.accessToken, partnerSlug: slug, isAuthenticated: true });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })
        ?.response?.data?.error ?? 'Error al registrar';
      set({ error: msg });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('partnerSlug');
    set({ user: null, accessToken: null, partnerSlug: null, isAuthenticated: false });
  },

  initFromStorage: async () => {
    set({ isInitializing: true });
    const token = localStorage.getItem('accessToken');
    if (!token) {
      set({ isInitializing: false });
      return;
    }
    try {
      const user = await authApi.me();
      const slug = localStorage.getItem('partnerSlug') ?? slugFromUrl();
      set({ user, accessToken: token, partnerSlug: slug, isAuthenticated: true });
    } catch {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('partnerSlug');
    } finally {
      set({ isInitializing: false });
    }
  },

  clearError: () => set({ error: null })
}));
