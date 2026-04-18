import { useSheetForm } from '@/hooks/use-sheet-form';
import { useCreateRole } from '../hooks/role.query';
import { Button } from '@/components/ui/button';
import { RoleForm } from './role-form';
import type { TRoleSchema } from '../schemas/role.schema';
import { PlusCircle } from 'lucide-react';
export function NewRole() {
  const { onOpen, onClose } = useSheetForm();
  const { mutateAsync, isPending } = useCreateRole();

  const submitHandler = async (data: TRoleSchema) => {
    await mutateAsync(data);
    onClose();
  };

  return (
    <Button
      onClick={() =>
        onOpen({
          title: 'New Role',
          content: <RoleForm onSubmit={submitHandler} isLoading={isPending} />
        })
      }
    >
      <PlusCircle /> Add New Role
    </Button>
  );
}
