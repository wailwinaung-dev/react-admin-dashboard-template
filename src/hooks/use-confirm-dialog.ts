import { create } from 'zustand';

interface contentProps {
  title: string;
  description: string;
}
interface ConfirmDialogState {
  isConfirming: boolean;
  isOpen: boolean;
  content: contentProps | undefined;
  isDanger: boolean;

  onConfirm: () => void;
  callback: () => void;
  onOpen: (content: contentProps, callback: () => void) => void;
  onClose: () => void;
}
export const useConfirmDialog = create<ConfirmDialogState>((set, get) => ({
  isConfirming: false,
  isOpen: false,
  content: undefined,
  isDanger: true,

  onConfirm: () => {
    get().callback();
    set({ isConfirming: true });
  },
  callback: () => {},
  onOpen: (content: contentProps, callback: () => void, isDanger = true) =>
    set({ isOpen: true, content, callback, isDanger }),
  onClose: () =>
    set({
      isOpen: false,
      content: undefined,
      callback: () => {},
      isConfirming: false
    })
}));
