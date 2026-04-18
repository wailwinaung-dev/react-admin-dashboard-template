import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSearchParams } from 'react-router';

export interface PaginationMetaProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
interface DataTablePaginationProps {
  meta: PaginationMetaProps;
}

export function DataTablePagination({
  meta: { page, limit, total, totalPages },
}: DataTablePaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedLimit = Number(searchParams.get('limit') || '10');
  const handlePageChange = (newPage: number, limit: number = selectedLimit) => {
    searchParams.set('page', newPage.toString());
    searchParams.set('limit', limit.toString());
    setSearchParams(searchParams);
  };

  return (
    <div className="flex items-center justify-between p-2">
      <div className="text-muted-foreground flex-1 text-sm">
        Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of{' '}
        {total} row(s)
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={selectedLimit.toString()}
            onValueChange={(value) => {
              handlePageChange(1, Number(value));
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={selectedLimit} />
            </SelectTrigger>
            <SelectContent side="top" className="select-content">
              {[10, 20, 25, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Page {page} of {totalPages}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex"
            onClick={() => {
              if (page > 1) {
                handlePageChange(1, selectedLimit);
              }
            }}
            disabled={page <= 1}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              if (page > 1) {
                handlePageChange(page - 1, selectedLimit);
              }
            }}
            disabled={page <= 1}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              if (page < totalPages) {
                handlePageChange(page + 1, selectedLimit);
              }
            }}
            disabled={page >= totalPages}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex"
            onClick={() => {
              if (page < totalPages) {
                handlePageChange(totalPages, selectedLimit);
              }
            }}
            disabled={page >= totalPages}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
