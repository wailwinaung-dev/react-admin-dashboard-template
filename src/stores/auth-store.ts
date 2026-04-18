import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useRBACStore } from './rbac-store';
import type { IUser } from '@/types';
type AuthState = {
  accessToken: string | null;
  user: IUser | null;
  expiredAt: Date | null;
  isHydrated: boolean;
  login: (token: string, user: IUser, expiredAt: Date) => void;
  logout: () => void;
  setHydrated: (val: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      expiredAt: null,
      isHydrated: false,
      setHydrated: (val) => set({ isHydrated: val }),
      login: (token, user, expiredAt) =>
        set({ accessToken: token, user, expiredAt }),
      logout: () => {
        set({ accessToken: null, user: null, expiredAt: null });
        useRBACStore.getState().removePermission();
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        // On app load, check if the token is expired
        if (state?.expiredAt && new Date(state.expiredAt) < new Date()) {
          state?.logout();
        }
        if (state) {
          state.setHydrated(true);
        } else {
          // 3. ✅ CRITICAL FIX: If state is null (empty storage), we MUST manually update the store
          useAuthStore.setState({ isHydrated: true });
        }
      }
    }
  )
);
