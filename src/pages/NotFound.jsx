import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container-page py-16 flex flex-col items-center text-center">
      <div className="text-6xl font-semibold text-primary-600 mb-2">404</div>
      <h1 className="text-lg font-semibold text-slate-900 mb-2">Page not found</h1>
      <p className="text-xs text-slate-600 mb-4 max-w-md">
        The page you are looking for may have been moved or no longer exists. Use the navigation links or return to the
        home page.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-md bg-primary-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-primary-700"
      >
        Go to home
      </Link>
    </div>
  );
}

export default NotFound;

