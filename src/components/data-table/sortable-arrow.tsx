import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSearchParams } from 'react-router';

interface SortableArrowProps {
  name: string;
  field: string;
}

export function SortableArrow({ name, field }: SortableArrowProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Get current sort string (e.g. "email:desc")
  const sortParam = searchParams.get('sort') || '';
  const [currentField, currentOrder] = sortParam.split(':');

  // 2. Check if this specific field is active
  const isSorted = currentField === field;
  const isAsc = isSorted && currentOrder === 'asc';
  const isDesc = isSorted && currentOrder === 'desc';

  const handleSort = () => {
    // Toggle: If currently Asc, go Desc. Else go Asc.
    const newOrder = isAsc ? 'desc' : 'asc';
    const newSortString = `${field}:${newOrder}`;

    setSearchParams((prev) => {
      // 3. Set the simple string format
      prev.set('sort', newSortString);

      // Optional: Reset page to 1
      // prev.set('page', '1');
      return prev;
    });
  };

  return (
    <Button variant="ghost" onClick={handleSort} className="-ml-4 h-8">
      {name}
      {isAsc ? (
        <ArrowUp className="ml-2 h-4 w-4" />
      ) : isDesc ? (
        <ArrowDown className="ml-2 h-4 w-4" />
      ) : (
        <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />
      )}
    </Button>
  );
}
