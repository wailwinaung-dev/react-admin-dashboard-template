import type { ReactNode } from 'react';
import { PageLoader } from '@/components/common/page-loader';
import { ErrorPage } from '@/components/common/error-page';

interface DataRendererProps {
  isLoading: boolean;
  isError: boolean;
  children: ReactNode;
  // Optional: Allow custom error component or loader if needed
  loader?: ReactNode;
  errorComponent?: ReactNode;
}

export function DataRenderer({
  isLoading,
  isError,
  children,
  loader = <PageLoader />,
  errorComponent = <ErrorPage />
}: DataRendererProps) {
  // 1. Handle Loading
  if (isLoading) {
    return <>{loader}</>;
  }

  // 2. Handle Error
  if (isError) {
    return <>{errorComponent}</>;
  }

  // 3. Handle Success (Render the actual page content)
  return <>{children}</>;
}
