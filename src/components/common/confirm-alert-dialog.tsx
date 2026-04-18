import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';

import { useConfirmDialog } from '@/hooks/use-confirm-dialog';
export default function ConfrimAlertDialog() {
  const { content, isOpen, onClose, onConfirm, isDanger } = useConfirmDialog();
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {content ? content.title : 'Are you absolutely sure?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {content
              ? content.description
              : `This action cannot be undone. This will permanently delete your data from our servers.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            variant={isDanger ? 'destructive' : 'default'}
          >
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
