import { create } from 'zustand';

interface Options {
  title: string;
  description?: string;
  content: React.ReactNode;
  action?: React.ReactNode;
  className?: string; // Add width property
}
interface SheetFormState {
  isOpen: boolean;
  onOpen: (options: Options) => void;
  onClose: () => void;
  options: Options | null;
}
export const useSheetForm = create<SheetFormState>((set) => ({
  isOpen: false,
  onOpen: (options: Options) => set({ isOpen: true, options: options }),
  onClose: () => set({ isOpen: false, options: null }),
  options: null
}));
