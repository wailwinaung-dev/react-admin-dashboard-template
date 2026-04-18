import { DataRenderer } from "@/components/common/data-renderer";
import { useGetPermissions } from "./hooks/permission.query";
import { SearchFilter } from "@/components/data-table/search-filter";
import { DataTable } from "@/components/data-table";
import { getColumns } from "./components/columns";
import { NewPermission } from "./components/new-permission";
import { ProtectedAction } from "@/components/common/protected-action";
import { PERMISSIONS } from "@/config/permissions";
export default function PermissionPage() {
  const { data, isLoading, isPending, isError } = useGetPermissions();
  return (
    <DataRenderer isLoading={isLoading || isPending} isError={isError}>
      <div className="flex justify-between items-center">
        <SearchFilter />
        <ProtectedAction perform={PERMISSIONS.permission.create}>
          <NewPermission />
        </ProtectedAction>
      </div>
      <DataTable
        columns={getColumns()}
        data={data?.data || []}
        pagiMeta={data?.meta}
      />
    </DataRenderer>
  );
}
