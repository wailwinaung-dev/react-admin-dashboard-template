import { ActionDropdown } from '@/components/common/action-dropdown';
import { ProtectedAction } from '@/components/common/protected-action';
import type { IRole } from '@/types/role.type';
import { useNavigate } from 'react-router';
import { EditRole } from './edit-role';
import { PERMISSIONS } from '@/config/permissions';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { ShieldCheck } from 'lucide-react';
import { memo } from 'react';
export const ActionCell = memo(({ role }: { role: IRole }) => {
  const navigate = useNavigate();

  return (
    <ActionDropdown className="w-36">
      <ProtectedAction perform={PERMISSIONS.role.update}>
        <EditRole role={role} />
      </ProtectedAction>

      <ProtectedAction perform={PERMISSIONS.role.assignPermissions}>
        <DropdownMenuItem
          onClick={() => navigate(`/setup/roles/${role.id}/permissions`)}
        >
          <ShieldCheck className="mr-2 h-4 w-4" /> Assign Permissions
        </DropdownMenuItem>
      </ProtectedAction>
    </ActionDropdown>
  );
});
