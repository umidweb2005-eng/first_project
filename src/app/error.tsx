"use client";

import * as React from "react";

import { ErrorState } from "@/components/feedback/error-state";

/**
 * Root error boundary. App Router renders this for uncaught errors in the
 * segment. Keep it dependency-light and resilient.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // In production this is where you'd report to your monitoring service.
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <ErrorState
        title="Something went wrong"
        description={error.message || "An unexpected error occurred."}
        onRetry={reset}
        retryLabel="Try again"
      />
    </main>
  );
}
