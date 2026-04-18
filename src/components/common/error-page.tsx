import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router';

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  let errorMessage = 'An unexpected error has occurred.';
  let statusCode = 500;

  if (isRouteErrorResponse(error)) {
    // Handle router-specific errors (like 404s thrown by loaders)
    errorMessage = error.statusText || error.data?.message;
    statusCode = error.status;
  } else if (error instanceof Error) {
    // Handle standard Javascript errors
    errorMessage = error.message;
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-cente px-4 text-center">
      <div className="rounded-x p-10 shadow-xl">
        <h1 className="text-6xl font-bold text-red-500">{statusCode}</h1>
        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          Oops! Something went wrong.
        </h2>
        <p className="mt-2 text-gray-600 max-w-md mx-auto">{errorMessage}</p>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="rounded-lg px-6 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="rounded-lg bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
