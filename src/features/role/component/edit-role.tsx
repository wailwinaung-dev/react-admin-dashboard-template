import { useSheetForm } from '@/hooks/use-sheet-form';
import type { IRole } from '@/types';
import { useUpdateRole } from '../hooks/role.query';
import type { TRoleSchema } from '../schemas/role.schema';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { RoleForm } from './role-form';
import { Pencil } from 'lucide-react';

export function EditRole({ role }: { role: IRole }) {
  const { onOpen, onClose } = useSheetForm();
  const { mutateAsync, isPending } = useUpdateRole(role.id);

  const submitHandler = async (data: TRoleSchema) => {
    await mutateAsync(data);
    onClose();
  };

  return (
    <DropdownMenuItem
      onClick={() =>
        onOpen({
          title: 'Edit Role',
          content: (
            <RoleForm
              onSubmit={submitHandler}
              isLoading={isPending}
              initialValues={{
                name: role.name,
                description: role.description || '',
              }}
            />
          ),
        })
      }
    >
      <Pencil className="mr-2 h-4 w-4" /> Edit
    </DropdownMenuItem>
  );
}
