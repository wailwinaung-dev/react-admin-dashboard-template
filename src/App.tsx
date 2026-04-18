import { RouterProvider } from 'react-router';
import { router } from './app/routes';
import { AppProviders } from './app/provider';

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}

export default App;
