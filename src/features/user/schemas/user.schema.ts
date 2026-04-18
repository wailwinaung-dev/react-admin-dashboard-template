import type { IRole } from '@/features/role/schemas/role.schema';
import { z } from 'zod';

export const userSchema = (type: 'create' | 'update') =>
  z.object({
    name: z
      .string()
      .min(1, 'Name is required')
      .max(100, 'Name must under 100 characters'),
    phone: z.string().min(1, 'Phone number is required'),
    email: z
      .email('Invalid email address')
      .max(100, 'Email must under 100 characters'),
    password:
      type === 'create'
        ? z.string().min(6, 'Password must be at least 6 characters')
        : z.undefined(),
    roleId: z.string().min(1, 'Role is required'),
  });

export type TUserSchema = z.infer<ReturnType<typeof userSchema>>;

export interface IUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  isFirstTime: boolean;
  roleId: string;

  // Relations
  role?: IRole;

  // Audit fields
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string; // ISO Date String
  updatedAt: string; // ISO Date String
  deletedAt: string | null;
}

