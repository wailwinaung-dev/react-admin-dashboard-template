import { Button } from "@/components/ui/button";
import { useSheetForm } from "@/hooks/use-sheet-form";
import { PlusCircle } from "lucide-react";
import { UserForm } from "./user-form";
import { useCreateUser } from "../hooks/user.query";
import type { TUserSchema } from "../schemas/user.schema";

export function NewUser() {
  const { onOpen, onClose } = useSheetForm();
  const { mutateAsync, isPending } = useCreateUser();

  const submitHandler = async (data: TUserSchema) => {
    await mutateAsync(data);
    onClose();
  };

  return (
    <Button
      onClick={() =>
        onOpen({
          title: "New User",
          content: <UserForm onSubmit={submitHandler} isLoading={isPending} />,
        })
      }
    >
      <PlusCircle /> Add New User
    </Button>
  );
}
