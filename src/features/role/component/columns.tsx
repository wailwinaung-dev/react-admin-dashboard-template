//import { ActionDropdown } from '@/components/common/action-dropdown';
import { SortableArrow } from '@/components/data-table/sortable-arrow';
import type { IRole } from '@/types';
import type { ColumnDef } from '@tanstack/react-table';
// import { EditRole } from './edit-role';
// import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
// import { ShieldCheck } from 'lucide-react';
// import { useNavigate } from 'react-router';
// import { ProtectedAction } from '@/components/common/protected-action';
// import { PERMISSIONS } from '@/config/permissions';
import { reableDate } from '@/lib/utils';
import { ActionCell } from './action-cell';
//const navigate = useNavigate();
export const getColumns = (): ColumnDef<IRole>[] => [
  {
    header: '#No.',
    cell: ({ row }) => <span>{row.index + 1}</span>,
  },
  {
    accessorKey: 'name',
    header: () => <SortableArrow name="Name" field={'name'} />,
  },
  {
    accessorKey: 'description',
    header: () => <SortableArrow name="Description" field={'description'} />,
  },
  {
    accessorKey: 'createdAt',
    cell: ({ row }) => <span>{reableDate(row.getValue('createdAt'))}</span>,
  },
  {
    id: 'Action',
    cell: ({ row }) => <ActionCell role={row.original} />,
  },
];
