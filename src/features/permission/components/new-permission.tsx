import { useSheetForm } from '@/hooks/use-sheet-form';
import { useCreatePermission } from '../hooks/permission.query';
import type { TPermissionSchema } from '../schemas/permission.schema';
import { Button } from '@/components/ui/button';
import { PermissionForm } from './permission-form';
import { PlusCircle } from 'lucide-react';

export function NewPermission() {
  const { onOpen, onClose } = useSheetForm();
  const { mutateAsync, isPending } = useCreatePermission();

  const submitHandler = async (data: TPermissionSchema) => {
    await mutateAsync(data);
    onClose();
  };

  return (
    <Button
      onClick={() =>
        onOpen({
          title: 'New Permission',
          content: (
            <PermissionForm onSubmit={submitHandler} isLoading={isPending} />
          )
        })
      }
    >
      <PlusCircle /> Add New Permission
    </Button>
  );
}
