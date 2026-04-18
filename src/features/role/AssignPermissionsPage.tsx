import { useParams } from 'react-router';
import {
  useAssignPermissions,
  useGetPermissionsByRole
} from './hooks/role.query';
import { PageLoader } from '@/components/common/page-loader';
import { ErrorPage } from '@/components/common/error-page';
import AsignPermissions from './component/asign-permissions';

export default function AssignPermissionsPage() {
  const { roleId } = useParams();
  const { data, isLoading, isPending, isError } = useGetPermissionsByRole(
    roleId!
  );
  const { mutateAsync, isPending: isPendingUpdate } = useAssignPermissions(
    roleId!
  );
  if (isLoading || isPending) {
    return <PageLoader />;
  }

  if (isError) {
    return <ErrorPage />;
  }

  const handleSubmit = async (permissions: string[]) => {
    await mutateAsync(permissions);
  };
  return (
    <AsignPermissions
      role={data}
      isSubmitting={isPendingUpdate}
      onSubmit={handleSubmit}
    />
  );
}
