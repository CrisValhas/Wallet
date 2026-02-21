import type { PartnerConfig } from '../types';

// ---------------------------------------------------------------------------
// The frontend holds NO brand-specific configs.
// All theming data comes from GET /partner/me (backend) and is cached in
// localStorage per partner. This file only provides a neutral loading skeleton
// used for the very first render before the backend response arrives.
// ---------------------------------------------------------------------------

const SKELETON_TYPOGRAPHY: PartnerConfig['theme']['typography'] = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  sizes: { xs: '11px', sm: '13px', base: '16px', lg: '18px', xl: '20px', '2xl': '24px', '3xl': '32px' },
  weights: { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700 }
};

const SKELETON_COPY: PartnerConfig['copy'] = {
  dashboard: {
    title: 'Mi Billetera',
    balanceLabel: 'Saldo',
    interestLabel: 'Interés',
    transactionsLabel: 'Transacciones',
    releaseButton: 'Transferir',
    saveButton: 'Depositar'
  },
  expenseManager: {
    title: 'Gastos',
    monthlyIncome: 'Ingresos',
    expenses: 'Gastos',
    savings: 'Ahorros',
    expensesByCategory: 'Por categoría',
    savingsPerformance: 'Evolución',
    recommendations: 'Recomendaciones'
  }
};

/**
 * Returns a neutral gray skeleton config for partnerId.
 * Only used as a placeholder while the real config loads from the backend.
 * DO NOT add brand-specific configs here — seed them in the backend database
 * using the JSON files in partner-seeds/
 */
export const getSkeletonConfig = (partnerId = 'default'): PartnerConfig => ({
  id: partnerId,
  name: partnerId,
  companyName: partnerId,
  currency: 'USD',
  locale: 'es',
  mode: 'SAAS',
  theme: {
    backgroundColor: '#F3F4F6',
    colors: {
      primary:    '#6B7280',
      secondary:  '#E5E7EB',
      accent:     '#6B7280',
      background: '#FFFFFF',
      surface:    '#F9FAFB',
      text: {
        primary:   '#111827',
        secondary: '#6B7280',
        inverse:   '#FFFFFF',
        onPrimary: '#FFFFFF'
      },
      status: {
        success: '#22C55E',
        error:   '#EF4444',
        warning: '#F59E0B',
        info:    '#3B82F6'
      }
    },
    typography: SKELETON_TYPOGRAPHY
  },
  assets: { logo: '', logoAlt: partnerId, banner: '', bannerAlt: partnerId, favicon: '' },
  copy: SKELETON_COPY
});

// Alias kept for backward compatibility with any existing import of getPartnerConfig
export const getPartnerConfig = (partnerId?: string): PartnerConfig =>
  getSkeletonConfig(partnerId);

export default {};
