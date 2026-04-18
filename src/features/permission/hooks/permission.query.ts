import axiosInstance from '@/lib/axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import type { TPermissionSchema } from '../schemas/permission.schema';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';

const permissionKeys = {
  all: ['permissions'] as const,
  list: (query: string) => [...permissionKeys.all, query] as const
};

export const useGetPermissions = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  return useQuery({
    queryKey: permissionKeys.list(query),
    queryFn: () => axiosInstance.get('/permissions?' + query),
    select: (data) => data.data
  });
};

export const useCreatePermission = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TPermissionSchema) =>
      axiosInstance.post('/permissions', data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: permissionKeys.all
      });
      toast.success('Permission created successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};

export const useUpdatePermission = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TPermissionSchema) =>
      axiosInstance.patch(`/permissions/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: permissionKeys.all
      });
      toast.success('Permission updated successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};

export const useDeletePermission = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => axiosInstance.delete(`/permissions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: permissionKeys.all
      });
      toast.success('Permission deleted successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};
