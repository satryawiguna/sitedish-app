/**
 * 404 Not Found Page
 */

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
      <div className="text-center px-6">
        <div className="mb-8">
          <span className="material-icons text-primary text-[120px]">error_outline</span>
        </div>
        <h1 className="text-6xl font-bold mb-4 text-navy-800 dark:text-background-light">404</h1>
        <h2 className="text-2xl font-semibold mb-4 text-navy-800 dark:text-background-light">
          Page Not Found
        </h2>
        <p className="text-navy-800/60 dark:text-background-light/60 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is
          temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          <span className="material-icons">home</span>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
