"use client";

import * as React from "react";
import {
  QueryClient,
  QueryClientProvider,
  type QueryClientConfig,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

/**
 * QueryProvider — configures TanStack Query for the whole app.
 *
 * NOTE: This is *configuration only*. No queries/mutations are wired to a
 * backend yet (the API is still under development). Feature teams will add
 * their own hooks later; this sets sensible global defaults.
 */
const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // Data is considered fresh for 60s before background refetch.
      staleTime: 60 * 1000,
      // Keep unused data cached for 5 minutes.
      gcTime: 5 * 60 * 1000,
      // Retry failed reads a couple of times with backoff.
      retry: 2,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
};

export function QueryProvider({ children }: { children: React.ReactNode }) {
  // One client per app instance; created lazily and kept stable across renders.
  const [queryClient] = React.useState(
    () => new QueryClient(queryClientConfig)
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" ? (
        <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
      ) : null}
    </QueryClientProvider>
  );
}
