import { useRBACStore } from '@/stores/rbac-store';

interface ProtectedActionProps {
  perform?: string;
  children?: React.ReactNode;
}

export function ProtectedAction({ perform, children }: ProtectedActionProps) {
  const { can } = useRBACStore();

  if (perform && !can(perform)) return null;
  return children;
}
