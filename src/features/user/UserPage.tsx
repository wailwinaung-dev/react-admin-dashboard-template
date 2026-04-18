import { useGetUsers } from "./hooks/user.query";
import { DataTable } from "@/components/data-table";
import { getColumns } from "./components/columns";
import { DataRenderer } from "@/components/common/data-renderer";
import { SearchFilter } from "@/components/data-table/search-filter";
import { NewUser } from "./components/new-user";
import { ProtectedAction } from "@/components/common/protected-action";
import { PERMISSIONS } from "@/config/permissions";
export default function UserPage() {
  const { data, isLoading, isPending, isError } = useGetUsers();
  return (
    <DataRenderer isLoading={isLoading || isPending} isError={isError}>
      <div className="flex justify-between items-center">
        <SearchFilter />
        <ProtectedAction perform={PERMISSIONS.user.create}>
          <NewUser />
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
