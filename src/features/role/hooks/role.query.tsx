import axiosInstance from '@/lib/axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useSearchParams } from 'react-router';
import { toast } from 'sonner';

const roleKeys = {
  all: ['roles'] as const,
  list: (query: string) => [...roleKeys.all, { query }] as const,
  lists: () => [...roleKeys.all, 'list'] as const,
  permissions: (id: string) => [...roleKeys.all, { id }, 'permissions'] as const
};

export const useGetRoles = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  return useQuery({
    queryKey: roleKeys.list(query),
    queryFn: () => axiosInstance.get('/roles?' + query),
    select: (data) => data.data
  });
};

export const useGetRolesList = () => {
  return useQuery({
    queryKey: roleKeys.lists(),
    queryFn: () => axiosInstance.get('/roles/list'),
    select: (data) => data.data
  });
};

export const useCreateRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosInstance.post('/roles', data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: roleKeys.all
      });
      toast.success('Role created successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};

export const useUpdateRole = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => axiosInstance.patch(`/roles/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: roleKeys.all
      });
      toast.success('Role updated successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};

export const useGetPermissionsByRole = (id: string) => {
  return useQuery({
    queryKey: roleKeys.permissions(id),
    queryFn: () => axiosInstance.get(`/roles/${id}/permissions`),
    select: (data) => data.data
  });
};

export const useAssignPermissions = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: string[]) =>
      axiosInstance.put(`/roles/${id}/permissions`, {
        permissionIds: data
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: roleKeys.all
      });
      toast.success('Permissions assigned successfully');
    },
    onError: (error) => {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message = axiosError?.response?.data?.message ?? axiosError.message;
      toast.error(message);
    }
  });
};
