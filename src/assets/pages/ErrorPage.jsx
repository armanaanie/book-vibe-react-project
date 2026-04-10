import React from 'react';
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      
      <h1 className="text-7xl font-extrabold text-red-500">404</h1>
      
      <h2 className="text-2xl md:text-3xl font-semibold mt-4 text-gray-800">
        Oops! Page not found
      </h2>
      
      <p className="text-gray-500 mt-2 text-center max-w-md">
        The page you're looking for doesn’t exist or has been moved.
      </p>

      <div className="mt-6 flex gap-4">
       

        <button>
          <Link
          to = "/"
          className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-200 transition"
        >
         Go Home
          </Link>
        </button>
      </div>
    </div>
    );
};

export default ErrorPage;