import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/auth-store';
import { useRBACStore } from '@/stores/rbac-store';
import axiosInstance from '@/lib/axios';
import type { loginForm } from '../schemas/auth.schema';

export function useLogin() {
  const login = useAuthStore((state) => state.login);
  const setPermission = useRBACStore((state) => state.setPermission);

  return useMutation({
    mutationFn: (data: loginForm) => axiosInstance.post('/auth/login', data),
    onSuccess: (data) => {
      const { access_token, user, expiredAt } = data.data;
      login(access_token, user, expiredAt);
      setPermission(user.permissions);
    }
  });
}
