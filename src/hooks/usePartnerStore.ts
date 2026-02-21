import { create } from 'zustand';
import type { PartnerConfig, PartnerResponse } from '../types';
import { getSkeletonConfig } from '../config/partners';
import { partnerApi } from '../services/api';

const cacheKey = (id: string) => `partner_config_${id}`;

/** Writes partner theme as CSS custom properties on :root for instant cross-component theming */
function applyTheme(config: PartnerConfig) {
  const root = document.documentElement;
  const { colors, typography, backgroundColor } = config.theme;

  root.style.setProperty('--color-primary',        colors.primary);
  root.style.setProperty('--color-secondary',      colors.secondary);
  root.style.setProperty('--color-accent',         colors.accent);
  root.style.setProperty('--color-background',     backgroundColor);
  root.style.setProperty('--color-surface',        colors.surface);
  root.style.setProperty('--color-bg',             colors.background);
  root.style.setProperty('--color-text-primary',   colors.text.primary);
  root.style.setProperty('--color-text-secondary', colors.text.secondary);
  root.style.setProperty('--color-text-on-primary',colors.text.onPrimary);
  root.style.setProperty('--color-success',        colors.status.success);
  root.style.setProperty('--color-error',          colors.status.error);
  root.style.setProperty('--color-warning',        colors.status.warning);
  root.style.setProperty('--color-info',           colors.status.info);
  root.style.setProperty('--font-family',          typography.fontFamily);

  // data-partner attr on <html> for potential CSS overrides
  root.setAttribute('data-partner', config.id);
}

/** Serialize & save a partner config to localStorage */
function saveToCache(config: PartnerConfig) {
  try {
    localStorage.setItem(cacheKey(config.id), JSON.stringify(config));
  } catch {
    // Quota exceeded or private mode — ignore
  }
}

/** Load a cached config from localStorage, returns null if not present */
function loadFromCache(partnerId: string): PartnerConfig | null {
  try {
    const raw = localStorage.getItem(cacheKey(partnerId));
    return raw ? (JSON.parse(raw) as PartnerConfig) : null;
  } catch {
    return null;
  }
}

/**
 * Maps a PartnerResponse (what the backend returns) to PartnerConfig (what the UI uses).
 * Falls back to skeleton values only for fields missing from the backend response.
 */
function mapRemoteToConfig(remote: PartnerResponse): PartnerConfig {
  const sk = getSkeletonConfig(remote.id);

  return {
    id:          remote.id,
    name:        remote.name        || sk.name,
    companyName: remote.companyName || sk.companyName,
    currency:    remote.currency    || sk.currency,
    locale:      remote.locale      || sk.locale,
    mode:        remote.mode        || sk.mode,
    theme: {
      backgroundColor: remote.theme.backgroundColor || sk.theme.backgroundColor,
      colors: {
        primary:    remote.theme.primaryColor   || sk.theme.colors.primary,
        secondary:  remote.theme.secondaryColor || sk.theme.colors.secondary,
        accent:     remote.theme.accentColor    || sk.theme.colors.accent,
        background: remote.theme.backgroundColor || sk.theme.colors.background,
        surface:    remote.theme.surfaceColor   || sk.theme.colors.surface,
        text: {
          primary:   remote.theme.textPrimary   || sk.theme.colors.text.primary,
          secondary: remote.theme.textSecondary || sk.theme.colors.text.secondary,
          inverse:   sk.theme.colors.text.inverse,
          onPrimary: remote.theme.textOnPrimary || sk.theme.colors.text.onPrimary
        },
        status: {
          success: remote.theme.statusSuccess || sk.theme.colors.status.success,
          error:   remote.theme.statusError   || sk.theme.colors.status.error,
          warning: remote.theme.statusWarning || sk.theme.colors.status.warning,
          info:    remote.theme.statusInfo    || sk.theme.colors.status.info
        }
      },
      typography: {
        ...sk.theme.typography,
        fontFamily: remote.theme.fontFamily || sk.theme.typography.fontFamily
      }
    },
    assets: {
      logo:      remote.theme.logoUrl    || sk.assets.logo,
      logoAlt:   remote.name             || sk.assets.logoAlt,
      banner:    remote.theme.bannerUrl  || sk.assets.banner,
      bannerAlt: remote.name             || sk.assets.bannerAlt,
      favicon:   remote.theme.faviconUrl || sk.assets.favicon
    },
    copy: remote.copy ?? sk.copy
  };
}

interface PartnerStore {
  config: PartnerConfig;
  setConfig: (config: PartnerConfig) => void;
  loadPartnerConfig: (partnerId?: string) => Promise<void>;
}

export const usePartnerStore = create<PartnerStore>((set) => ({
  config: getSkeletonConfig(),
  setConfig: (config) => set({ config }),

  loadPartnerConfig: async (partnerId?: string) => {
    const id = partnerId ?? 'default';

    // ── Step 1: instant render ──────────────────────────────────────────────
    // Use cached config if available, otherwise show neutral skeleton.
    // Either way apply theme immediately so there is no color flash.
    const cached = loadFromCache(id);
    const initial = cached ?? getSkeletonConfig(id);
    set({ config: initial });
    applyTheme(initial);

    // ── Step 2: fetch from backend ──────────────────────────────────────────
    // Build PartnerConfig 100% from the backend response (no local brand data).
    try {
      const remote = await partnerApi.getMe();
      const config = mapRemoteToConfig(remote);

      saveToCache(config);
      set({ config });
      applyTheme(config);
    } catch {
      // Backend unreachable — persist skeleton so next load is still instant
      if (!cached) saveToCache(initial);
    }
  }
}));
