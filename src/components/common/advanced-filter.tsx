import { Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { useSheetForm } from '@/hooks/use-sheet-form';
import { useAdvancedFilter } from '@/hooks/use-advanced-filter';
import { X } from 'lucide-react';

interface AdvancedFilterProps {
  fields: React.ReactNode;
}

export function AdvancedFilter({ fields }: AdvancedFilterProps) {
  const { onOpen } = useSheetForm();
  const { activeFilterCount } = useAdvancedFilter(); // Read the active count

  return (
    <div>
      <Button
        variant="outline"
        className="relative"
        onClick={() =>
          onOpen({
            title: 'Advanced Filter',
            content: fields,
            action: (
              <div className="flex gap-2">
                <Button
                  type="reset"
                  variant="outline"
                  form="advanced-filter-form"
                >
                  Reset
                </Button>

                <Button
                  type="submit"
                  form="advanced-filter-form" // <-- This connects the button to the form above!
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  Apply Filter
                </Button>
              </div>
            ),
          })
        }
      >
        <Filter className="h-4 w-4" />
        {activeFilterCount > 0 && (
          <span className="absolute -top-2 -right-2 h-5 w-5 bg-destructive text-white text-xs rounded-full flex items-center justify-center font-semibold">
            {activeFilterCount}
          </span>
        )}
      </Button>
    </div>
  );
}

export function ActiveFilters() {
  const { filters, setFilters, clearFilters } = useAdvancedFilter();

  // If there are no advanced filters applied, don't render anything
  if (Object.keys(filters).length === 0) return null;

  const removeFilter = (key: string) => {
    // Because of how we built the hook, passing undefined deletes the key from the URL!
    setFilters({ [key]: undefined });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mt-4">
      {Object.entries(filters).map(([key, value]) => (
        <div
          key={key}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded-md"
        >
          {/* Capitalize the key so 'username' becomes 'Username' */}
          <span className="capitalize text-gray-500">{key}:</span>
          <span className="font-medium">{value}</span>

          <button
            onClick={() => removeFilter(key)}
            className="ml-1 text-gray-400 hover:text-gray-700 focus:outline-none transition-colors"
            aria-label={`Remove ${key} filter`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}

      <button
        onClick={clearFilters}
        className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 ml-2 transition-colors"
      >
        Clear all
      </button>
    </div>
  );
}
