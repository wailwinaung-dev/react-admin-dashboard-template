import { ActionDropdown } from "@/components/common/action-dropdown";
import { SortableArrow } from "@/components/data-table/sortable-arrow";
import { reableDate } from "@/lib/utils";
import type { IPermission } from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { EditPermission } from "./edit-permission";
import { DeletePermission } from "./delete-permission";
import { ProtectedAction } from "@/components/common/protected-action";
import { PERMISSIONS } from "@/config/permissions";

export const getColumns = (): ColumnDef<IPermission>[] => [
  {
    header: "#No.",
    cell: ({ row }) => <span>{row.index + 1}</span>,
  },
  {
    accessorKey: "module",
    header: () => <SortableArrow name="Module" field={"module"} />,
  },
  {
    accessorKey: "action",
    header: () => <SortableArrow name="Action" field={"action"} />,
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    header: () => <SortableArrow name="Created At" field={"createdAt"} />,
    accessorKey: "createdAt",
    cell: ({ row }) => <span>{reableDate(row.original.createdAt)}</span>,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const permission = row.original;
      return (
        <ActionDropdown>
          <ProtectedAction perform={PERMISSIONS.permission.update}>
            <EditPermission permission={permission} />
          </ProtectedAction>
          <ProtectedAction perform={PERMISSIONS.permission.delete}>
            <DeletePermission permission={permission} />
          </ProtectedAction>
        </ActionDropdown>
      );
    },
  },
];
