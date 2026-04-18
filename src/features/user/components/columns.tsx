import { SortableArrow } from '@/components/data-table/sortable-arrow';
import { reableDate } from '@/lib/utils';
import type { IUser } from '@/types';
import type { ColumnDef } from '@tanstack/react-table';
import { EditUser } from './edit-user';
import { DeleteUser } from './delete-user';
import { ActionDropdown } from '@/components/common/action-dropdown';
import { ProtectedAction } from '@/components/common/protected-action';
import { PERMISSIONS } from '@/config/permissions';
export const getColumns = (): ColumnDef<IUser>[] => [
  {
    header: '#No.',
    cell: ({ row }) => <span>{row.index + 1}</span>,
  },
  {
    accessorKey: 'name',
    header: () => <SortableArrow name="Name" field={'name'} />,
  },
  {
    accessorKey: 'role.name',
    header: 'Role',
  },
  {
    accessorKey: 'phone',
    header: 'Phone No',
  },
  {
    accessorKey: 'email',
    header: () => <SortableArrow name="Email" field={'email'} />,
  },

  {
    accessorKey: 'createdAt',
    header: () => <SortableArrow name="Created At" field={'createdAt'} />,
    cell: ({ row }) => <span>{reableDate(row.getValue('createdAt'))}</span>,
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const user = row.original;
      return (
        <ActionDropdown>
          <ProtectedAction perform={PERMISSIONS.user.update}>
            <EditUser user={user} />
          </ProtectedAction>
          <ProtectedAction perform={PERMISSIONS.user.delete}>
            <DeleteUser user={user} />
          </ProtectedAction>
        </ActionDropdown>
      );
    },
  },
];
