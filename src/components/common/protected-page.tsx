import { useRBACStore } from '@/stores/rbac-store';
import { ForbiddenPage } from './forbidden-page';

interface PageProps {
  perform: string;
  children?: React.ReactNode;
}

export function ProtectedPage({ perform, children }: PageProps) {
  const can = useRBACStore((state) => state.can);

  if (perform && !can(perform)) return <ForbiddenPage />;
  return children;
}
