import { useSearchParams } from "react-router";
import { useMemo } from "react";

// Define parameters that belong to the global table state, not the advanced filters
const GLOBAL_PARAMS = ["search", "page", "limit", "sort"];

export function useAdvancedFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse ONLY the advanced filter URL parameters into an object
  const filters = useMemo(() => {
    const entries = Array.from(searchParams.entries()).filter(
      ([key]) => !GLOBAL_PARAMS.includes(key),
    );
    return Object.fromEntries(entries);
  }, [searchParams]);

  // Update URL parameters (this naturally preserves globals because it copies searchParams)
  const setFilters = (newFilters: Record<string, string | undefined>) => {
    const nextParams = new URLSearchParams(searchParams);

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key); // Remove from URL if empty
      }
    });
    setSearchParams(nextParams);
  };

  // Clear filters while PRESERVING the global params
  const clearFilters = () => {
    const nextParams = new URLSearchParams();

    // Loop through our allowed global params and copy them over if they exist
    GLOBAL_PARAMS.forEach((key) => {
      const value = searchParams.get(key);
      if (value) {
        nextParams.set(key, value);
      }
    });

    setSearchParams(nextParams);
  };

  // Calculate active filters to display in the badge (excluding global params)
  const activeFilterCount = Array.from(searchParams.keys()).filter(
    (key) => !GLOBAL_PARAMS.includes(key),
  ).length;

  return { filters, setFilters, clearFilters, activeFilterCount };
}
