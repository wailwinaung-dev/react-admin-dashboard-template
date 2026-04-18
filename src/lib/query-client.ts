import { QueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const err = error as AxiosError;
        // Disable retry for all 4xx client errors
        if (
          err.response?.status &&
          err.response.status >= 400 &&
          err.response.status < 500
        ) {
          return false;
        }
        // Allow up to 3 retries for 5xx or network issues
        return failureCount < 3;
      }
    }
  }
});
