"use client";

import Link from "next/link";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

export default function ErrorPage({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="ss-error-page">

      <div className="ss-error-icon">
        <AlertCircle size={40} />
      </div>

      <p className="ss-error-label">
        StudioSpace
      </p>

      <h1>Something went wrong.</h1>

      <p>
        We could not load this page.
        Please try again or return to the homepage.
      </p>

      <div className="flex flex-wrap justify-center gap-3">

        <button
          type="button"
          onClick={reset}
          className="ss-error-primary"
        >
          <RefreshCw size={18} />
          Try again
        </button>

        <Link
          href="/"
          className="ss-error-secondary"
        >
          <Home size={18} />
          Homepage
        </Link>

      </div>

    </section>
  );
}
