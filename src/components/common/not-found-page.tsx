import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 px-6 text-center">
      {/* Illustration / Icon */}
      <div className="mb-8">
        <svg
          className="mx-auto h-32 w-32 text-indigo-100"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M13 13h-2V7h2m0 10h-2v-2h2M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2z" />
        </svg>
      </div>

      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-lg text-gray-500">
        Sorry, we couldn’t find the page you’re looking for.
      </p>

      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 transition-all duration-200"
        >
          Go back home
          <span aria-hidden="true" className="ml-2">
            &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
};
