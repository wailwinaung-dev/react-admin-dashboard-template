import type { IPermission } from '@/features/permission/schemas/permission.schema';
import z from 'zod';

export const roleSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(50, 'Name must under 50 characters'),
  description: z.string().optional(),
});

export type TRoleSchema = z.infer<typeof roleSchema>;

export interface IRole {
  id: string;
  name: string;
  description: string | null;

  // Relations
  RolePermission?: IRolePermission[];

  // Audit fields
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface IRolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  description: string | null;
  assignedBy: string | null;

  // Relations
  permission?: IPermission;
  role?: IRole;

  createdAt: string;
  updatedAt: string;
}

export interface ICheckedPermission extends IPermission {
  checked: boolean;
}
export interface IRoleCheckedPermissions extends IRole {
  permissions: ICheckedPermission[];
}

