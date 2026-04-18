import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useSheetForm } from '@/hooks/use-sheet-form';
import { PenBoxIcon } from 'lucide-react';
import { UserForm } from './user-form';
import { useUpdateUser } from '../hooks/user.query';
import type { IUser } from '@/types';
import type { TUserSchema } from '../schemas/user.schema';

export function EditUser({ user }: { user: IUser }) {
  const { onOpen, onClose } = useSheetForm();

  const { mutateAsync, isPending } = useUpdateUser(user.id);

  const handleSubmit = async (data: TUserSchema) => {
    await mutateAsync(data);
    onClose();
  };

  return (
    <DropdownMenuItem
      onClick={() =>
        onOpen({
          title: 'Edit User',
          content: (
            <UserForm
              initialValues={{
                name: user.name,
                phone: user.phone,
                email: user.email,
                roleId: user.roleId,
                password: undefined
              }}
              onSubmit={handleSubmit}
              isLoading={isPending}
            />
          )
        })
      }
    >
      <PenBoxIcon className="mr-2 h-4 w-4" /> Edit
    </DropdownMenuItem>
  );
}
