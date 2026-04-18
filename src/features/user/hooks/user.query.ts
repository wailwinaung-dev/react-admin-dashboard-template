import axiosInstance from '@/lib/axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import type { TUserSchema } from '../schemas/user.schema';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';

export const userKeys = {
  all: ['user'] as const,
  list: (filters: string) => [...userKeys.all, { filters }] as const
};

export function useGetUsers() {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  return useQuery({
    queryKey: userKeys.list(query),
    queryFn: () => axiosInstance.get('/users?' + query),
    select: (data) => data.data
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TUserSchema) => axiosInstance.post('/users', data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all
      });
      toast.success('User created successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
}

export function useUpdateUser(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TUserSchema) =>
      axiosInstance.patch(`/users/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all
      });
      toast.success('User updated successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
}

export function useDeleteUser(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => axiosInstance.delete(`/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all
      });
      toast.success('User deleted successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
}
