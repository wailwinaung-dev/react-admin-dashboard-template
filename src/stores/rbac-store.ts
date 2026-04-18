import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useAuthStore } from './auth-store';

interface RBACState {
  permissions: string[];
  setPermission: (val: string[]) => void;
  removePermission: () => void;
  can: (perform: string) => boolean;
}

export const useRBACStore = create<RBACState>()(
  persist(
    (set, get) => ({
      permissions: [],
      setPermission: (val) => set(() => ({ permissions: val })),
      removePermission: () =>
        set(() => ({
          permissions: []
        })),
      can: (perform: string) => {
        const roleName = useAuthStore.getState().user?.role?.name;
        if (roleName === 'DEVELOPER' || roleName === 'SUPER ADMIN') {
          return true;
        }
        return get().permissions?.includes(perform);
      }
    }),
    {
      name: 'rbac-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage) // (optional) by default, 'localStorage' is used
    }
  )
);
