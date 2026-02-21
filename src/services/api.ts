import axios from 'axios';
import type {
  AuthResponse,
  PartnerListItem,
  WalletResponse,
  Transaction,
  MonthlySummaryResponse,
  PartnerResponse
} from '../types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const getPartnerId = (): string => {
  const match = window.location.pathname.match(/^\/([^/]+)\//);
  return match ? match[1] : 'default';
};

// ─── Axios instance ───────────────────────────────────────────────────────────

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// ─── Request interceptor: inject partner-id + JWT ────────────────────────────

http.interceptors.request.use((config) => {
  config.headers['x-partner-id'] = getPartnerId();

  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// ─── Response interceptor: 401 → refresh → retry ─────────────────────────────

let isRefreshing = false;
let failedQueue: Array<{ resolve: (v: string) => void; reject: (e: unknown) => void }> = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((p) => (token ? p.resolve(token) : p.reject(error)));
  failedQueue = [];
};

http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          original.headers['Authorization'] = `Bearer ${token}`;
          return http(original);
        });
      }

      original._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        isRefreshing = false;
        // Redirect to login if no refresh token available
        window.location.href = `/${getPartnerId()}/login`;
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.post<AuthResponse>(
          `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api'}/auth/refresh`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' } }
        );

        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);

        http.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`;
        original.headers['Authorization'] = `Bearer ${data.accessToken}`;

        processQueue(null, data.accessToken);
        return http(original);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = `/${getPartnerId()}/login`;
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authApi = {
  login: (email: string, password: string) =>
    http.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),

  register: (email: string, password: string, partnerId?: string) =>
    http.post<AuthResponse>('/auth/register', { email, password, partnerId }).then((r) => r.data),

  refresh: (refreshToken: string) =>
    http.post<AuthResponse>('/auth/refresh', { refreshToken }).then((r) => r.data),

  me: () =>
    http.get<AuthResponse['user']>('/auth/me').then((r) => r.data)
};

// ─── Partner API ──────────────────────────────────────────────────────────────

export const partnerApi = {
  getMe: () =>
    http.get<PartnerResponse>('/partner/me').then((r) => r.data),

  patchTheme: (id: string, theme: Partial<PartnerResponse['theme']>) =>
    http.patch(`/partners/${id}/theme`, theme).then((r) => r.data)
};

// ─── Wallet API ───────────────────────────────────────────────────────────────

export const walletApi = {
  getWallet: () =>
    http.get<WalletResponse>('/wallet').then((r) => r.data),

  deposit: (amount: number, description?: string, category?: string) =>
    http.post<Transaction>('/wallet/deposit', { amount, description, category }).then((r) => r.data),

  withdraw: (amount: number, description?: string, category?: string) =>
    http.post<Transaction>('/wallet/withdraw', { amount, description, category }).then((r) => r.data)
};

// ─── Transactions API ─────────────────────────────────────────────────────────

export const transactionsApi = {
  getAll: (params?: { limit?: number; from?: string; to?: string; category?: string }) =>
    http.get<Transaction[]>('/transactions', { params }).then((r) => r.data)
};

// ─── Public partners list (no auth, no x-partner-id) ────────────────────────

const publicHttp = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

export const partnersApi = {
  getAll: () => publicHttp.get<PartnerListItem[]>('/partners').then((r) => r.data)
};

// ─── Expense API ──────────────────────────────────────────────────────────────

export const expenseApi = {
  getMonths: () =>
    http.get<string[]>('/expense/months').then((r) => r.data),

  getSummary: (month: string) =>
    http.get<MonthlySummaryResponse>('/expense/summary', { params: { month } }).then((r) => r.data),

  importCsv: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return http.post('/expense/import/csv', form, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};
