"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Hook your error reporter (Sentry, etc.) in here.
    console.error(error);
  }, [error]);

  return (
    <div className="status-page">
      <section className="error-card" aria-labelledby="error-title">
        <p className="error-code" aria-hidden="true">
          404
        </p>
        <h1 id="error-title">Oops! Page Not Found</h1>
        <button className="status-action error-retry sr-only" type="button" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </div>
  );
}
