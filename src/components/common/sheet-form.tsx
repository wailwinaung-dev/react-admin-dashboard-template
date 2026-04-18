import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useSheetForm } from "@/hooks/use-sheet-form";

export default function SheetForm() {
  const { isOpen, options, onClose } = useSheetForm();
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className={`${options?.className}`}>
        <SheetHeader className="px-4">
          <SheetTitle>{options?.title}</SheetTitle>
          <SheetDescription>{options?.description}</SheetDescription>
        </SheetHeader>
        <div className="flex-1">{options?.content}</div>
        {options?.action && (
          <SheetFooter className="px-4">{options.action}</SheetFooter> // options.action
        )}
      </SheetContent>
    </Sheet>
  );
}
