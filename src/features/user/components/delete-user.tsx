import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Trash2 } from 'lucide-react';
import { useDeleteUser } from '../hooks/user.query';
import { useConfirmDialog } from '@/hooks/use-confirm-dialog';
import type { IUser } from '@/types';

export function DeleteUser({ user }: { user: IUser }) {
  const { mutate, isPending } = useDeleteUser(user.id);
  const { onOpen } = useConfirmDialog();

  const handleDelete = () => {
    onOpen(
      {
        title: 'Delete User',
        description: `Are you sure you want to delete "${user.name}"? This action cannot be undone.`
      },
      mutate
    );
  };
  return (
    <DropdownMenuItem
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600"
    >
      {isPending ? (
        'Deleting...'
      ) : (
        <>
          <Trash2 className="mr-2 h-4 w-4" /> Delete{' '}
        </>
      )}
    </DropdownMenuItem>
  );
}
