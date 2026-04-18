import { PageLoader } from "@/components/common/page-loader";
import { useAuthStore } from "@/stores/auth-store";
import { Navigate, Outlet, useLocation } from "react-router";
import SheetForm from "@/components/common/sheet-form";
import { Toaster } from "@/components/ui/sonner";
import ConfrimAlertDialog from "@/components/common/confirm-alert-dialog";
const PUBLIC_PATHS = ["/login"];
export function RootLayout() {
  const { accessToken, isHydrated } = useAuthStore();
  const location = useLocation();

  const isPublicPath = PUBLIC_PATHS.includes(location.pathname);

  if (!isHydrated) {
    return <PageLoader />;
  }

  if (!accessToken && !isPublicPath) {
    return <Navigate to="/login" replace />;
  }

  if (accessToken && isPublicPath) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Outlet />
      <Toaster
        position="top-right"
        toastOptions={{ duration: 4000 }}
        richColors
        theme="light"
      />
      <SheetForm />
      <ConfrimAlertDialog />
    </>
  );
}
