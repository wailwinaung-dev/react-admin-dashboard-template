import { DataRenderer } from "@/components/common/data-renderer";
import { useGetRoles } from "./hooks/role.query";
import { DataTable } from "@/components/data-table";
import { getColumns } from "./component/columns";
import { SearchFilter } from "@/components/data-table/search-filter";
import { NewRole } from "./component/new-role";
import { ProtectedAction } from "@/components/common/protected-action";
import { PERMISSIONS } from "@/config/permissions";
export default function RolePage() {
  const { data, isLoading, isPending, isError } = useGetRoles();
  return (
    <DataRenderer isLoading={isLoading || isPending} isError={isError}>
      <div className="flex justify-between items-center">
        <SearchFilter />
        <ProtectedAction perform={PERMISSIONS.role.create}>
          <NewRole />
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
