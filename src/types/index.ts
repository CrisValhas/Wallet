// ─── Backend DTOs ────────────────────────────────────────────────────────────

/** Returned by GET /api/partners — public endpoint, no auth required */
export interface PartnerListItem {
  id: string;
  name: string;
  companyName: string;
  currency: string;
  locale: string;
  mode: 'SAAS' | 'BAAS';
  primaryColor: string;
  logoUrl: string;
  appName: string;
  bannerUrl: string;
  faviconUrl: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: UserDto;
}

export interface UserDto {
  id: string;
  email: string;
  role: 'EndUser' | 'PartnerAdmin' | 'Support';
  partnerId: string;
}

export type TransactionCategory =
  | 'Uncategorized' | 'Food' | 'Transport' | 'Housing' | 'Health'
  | 'Entertainment' | 'Education' | 'Shopping' | 'Savings' | 'Income'
  | 'Transfer' | 'Other';

export interface Transaction {
  id: string;
  amount: number;
  type: 'In' | 'Out';
  category: TransactionCategory;
  description: string;
  status: 'Settled' | 'Pending' | 'Failed';
  occurredAt: string; // ISO 8601 UTC
}

export interface WalletInfo {
  userId: string;
  email: string;
  partnerId: string;
  createdAt: string;
}

export interface WalletResponse {
  walletId: string;
  balance: number;
  annualInterestRate: number;
  computedInterest: number;
  walletInfo: WalletInfo;
  lastTransactions: Transaction[];
}

export interface PartnerResponse {
  id: string;
  name: string;
  companyName: string;
  currency: string;
  locale: string;
  mode: 'SAAS' | 'BAAS';
  theme: {
    // Colors
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    backgroundColor: string;
    surfaceColor: string;
    textPrimary: string;
    textSecondary: string;
    textOnPrimary: string;
    statusSuccess: string;
    statusError: string;
    statusWarning: string;
    statusInfo: string;
    // Typography
    fontFamily: string;
    // Assets
    logoUrl: string;
    bannerUrl: string;
    faviconUrl: string;
    appName: string;
  };
  copy: {
    dashboard: {
      title: string;
      balanceLabel: string;
      interestLabel: string;
      transactionsLabel: string;
      releaseButton: string;
      saveButton: string;
    };
    expenseManager: {
      title: string;
      monthlyIncome: string;
      expenses: string;
      savings: string;
      expensesByCategory: string;
      savingsPerformance: string;
      recommendations: string;
    };
  };
}

export interface MonthlySummaryResponse {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  savingsRate: number;
  breakdownByCategory: { category: string; amount: number; percentage: number }[];
  trendLineData: { month: string; income: number; expenses: number; savings: number }[];
  recommendations: { title: string; detail: string; severity: 'Info' | 'Warning' | 'Critical' }[];
}

export interface BackendError {
  error: string;
}

// ─── UI / Theming ─────────────────────────────────────────────────────────────

export type ExpenseCategory = 'food' | 'transport' | 'entertainment' | 'utilities' | 'shopping' | 'health' | 'other';

export interface CategoryBudget {
  category: ExpenseCategory;
  budgetAmount: number;
  spentAmount: number;
  month: string;
}

export interface PartnerConfig {
  id: string;
  name: string;
  companyName: string;
  currency: string;
  locale: string;
  mode: 'SAAS' | 'BAAS';
  theme: {
    backgroundColor: string;
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      text: {
        primary: string;
        secondary: string;
        inverse: string;
        onPrimary: string;
      };
      status: {
        success: string;
        error: string;
        warning: string;
        info: string;
      };
    };
    typography: {
      fontFamily: string;
      sizes: {
        xs: string;
        sm: string;
        base: string;
        lg: string;
        xl: string;
        '2xl': string;
        '3xl': string;
      };
      weights: {
        light: number;
        regular: number;
        medium: number;
        semibold: number;
        bold: number;
      };
    };
  };
  assets: {
    logo: string;
    logoAlt: string;
    banner?: string;
    bannerAlt?: string;
    favicon?: string;
  };
  copy: {
    dashboard: {
      title: string;
      balanceLabel: string;
      interestLabel: string;
      transactionsLabel: string;
      releaseButton: string;
      saveButton: string;
    };
    expenseManager: {
      title: string;
      monthlyIncome: string;
      expenses: string;
      savings: string;
      expensesByCategory: string;
      savingsPerformance: string;
      recommendations: string;
    };
  };
}


