import { useNavigate } from 'react-router';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button'; // Assuming you have shadcn/ui buttons

export function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background px-4 text-center">
      {/* Visual Icon with Ring Animation */}
      <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
        <div className="absolute h-full w-full animate-ping rounded-full bg-red-100 opacity-75 dark:bg-red-900/10"></div>
        <ShieldAlert className="relative h-12 w-12 text-red-600 dark:text-red-500" />
      </div>

      {/* Main Text Content */}
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Access Denied
        </h1>
        <p className="mx-auto max-w-150 text-muted-foreground md:text-xl/relaxed">
          You don't have permission to view this page. <br />
          If you believe this is a mistake, please contact your administrator.
        </p>
      </div>

      {/* Error Code Decoration */}
      <p className="mt-8 font-mono text-sm font-medium text-muted-foreground/50">
        ERROR CODE: 403_FORBIDDEN
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Go Back
        </Button>

        <Button
          onClick={() => navigate('/')}
          className="gap-2 bg-red-600 hover:bg-red-700 text-white"
        >
          <Home className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
