import type { IPermission } from '@/types';
import { useDeletePermission } from '../hooks/permission.query';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Trash } from 'lucide-react';
import { useConfirmDialog } from '@/hooks/use-confirm-dialog';

export function DeletePermission({ permission }: { permission: IPermission }) {
  const { mutate, isPending } = useDeletePermission(permission.id);
  const { onOpen } = useConfirmDialog();

  const handleDelete = () => {
    onOpen(
      {
        title: 'Delete Permission',
        description: `Are you sure you want to delete "${permission.module}: ${permission.action}"? This action cannot be undone.`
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
      <Trash className="mr-2 h-4 w-4" /> Delete
    </DropdownMenuItem>
  );
}
