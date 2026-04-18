import { createBrowserRouter } from 'react-router';
import LoginPage from '@/features/auth/LoginPage';
import { RootLayout } from '@/app/layouts/RootLayout';
import { ErrorPage } from '@/components/common/error-page';
import { NotFoundPage } from '@/components/common/not-found-page';
import { MainLayout } from '@/app/layouts/MainLayout';
import UserPage from '@/features/user/UserPage';
import { ProtectedPage } from '@/components/common/protected-page';
import { PERMISSIONS } from '@/config/permissions';
import PermissionPage from '@/features/permission/PermissionPage';
import RolePage from '@/features/role/RolePage';
import AssignPermissionsPage from '@/features/role/AssignPermissionsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    // Wrap the entire app in Suspense to catch any lazy loading
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <div>Home Page</div>,
          },
          {
            path: '*',
            element: <ErrorPage />,
          },
          {
            path: '*',
            element: <NotFoundPage />,
          },
          
          {
            path: 'setup',
            children: [
              {
                path: 'users',
                element: (
                  <ProtectedPage perform={PERMISSIONS.user.read}>
                    <UserPage />
                  </ProtectedPage>
                ),
              },
              {
                path: 'roles',

                children: [
                  {
                    index: true,
                    element: (
                      <ProtectedPage perform={PERMISSIONS.role.read}>
                        <RolePage />
                      </ProtectedPage>
                    ),
                  },
                  {
                    path: ':roleId/permissions',
                    element: (
                      <ProtectedPage perform={PERMISSIONS.role.read}>
                        <AssignPermissionsPage />
                      </ProtectedPage>
                    ),
                  },
                ],
              },
              {
                path: 'permissions',
                element: (
                  <ProtectedPage perform={PERMISSIONS.permission.read}>
                    <PermissionPage />
                  </ProtectedPage>
                ),
              },
            ],
          },
        ],
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
