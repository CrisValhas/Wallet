import { create } from 'zustand';
import type { WalletResponse } from '../types';
import { walletApi } from '../services/api';

interface Store {
  wallet: WalletResponse | null;
  loading: boolean;
  error: string | null;
  loadWallet: () => Promise<void>;
  setWallet: (wallet: WalletResponse) => void;
}

export const useStore = create<Store>((set) => ({
  wallet: null,
  loading: false,
  error: null,

  loadWallet: async () => {
    set({ loading: true, error: null });
    try {
      const data = await walletApi.getWallet();
      set({ wallet: data });
    } catch {
      set({ error: 'No se pudo cargar la billetera' });
    } finally {
      set({ loading: false });
    }
  },

  setWallet: (wallet) => set({ wallet })
}));
