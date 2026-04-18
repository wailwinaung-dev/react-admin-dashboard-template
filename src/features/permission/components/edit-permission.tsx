import { useSheetForm } from '@/hooks/use-sheet-form';
import type { IPermission } from '@/types';
import { useUpdatePermission } from '../hooks/permission.query';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { PermissionForm } from './permission-form';
import { Pencil } from 'lucide-react';
import type { TPermissionSchema } from '../schemas/permission.schema';

export function EditPermission({ permission }: { permission: IPermission }) {
  const { onOpen, onClose } = useSheetForm();
  const { mutateAsync, isPending } = useUpdatePermission(permission.id);

  const submitHandler = async (data: TPermissionSchema) => {
    await mutateAsync(data);
    onClose();
  };
  return (
    <DropdownMenuItem
      onClick={() =>
        onOpen({
          title: 'Edit Permission',
          content: (
            <PermissionForm
              onSubmit={submitHandler}
              isLoading={isPending}
              initialValues={{
                module: permission.module,
                action: permission.action,
                description: permission.description ?? ''
              }}
            />
          )
        })
      }
    >
      <Pencil className="mr-2 h-4 w-4" /> Edit
    </DropdownMenuItem>
  );
}
