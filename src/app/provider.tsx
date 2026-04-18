import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client"; // Import from step 1
import { ThemeProvider } from "@/app/layouts/theme-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
