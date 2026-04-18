import z from 'zod';

export const permissionSchema = z.object({
  module: z.string().min(1, 'Module is required'),
  action: z.string().min(1, 'Action is required'),
  description: z.string().optional().or(z.literal(''))
});

export type TPermissionSchema = z.infer<typeof permissionSchema>;

export interface IPermission {
  id: string;
  module: string;
  action: string;
  description: string | null;

  // Audit fields
  createdAt: string;
  updatedAt: string;
}

