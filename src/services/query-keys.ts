/**
 * Centralized TanStack Query key factory.
 *
 * FOUNDATION ONLY: no requests are made anywhere yet. This establishes the
 * convention feature teams will follow so keys stay consistent and
 * invalidation is predictable once the backend is ready.
 *
 * @example
 * useQuery({ queryKey: queryKeys.example.list({ page: 1 }), queryFn: … });
 */
export const queryKeys = {
  example: {
    all: ["example"] as const,
    lists: () => [...queryKeys.example.all, "list"] as const,
    list: (params: Record<string, unknown>) =>
      [...queryKeys.example.lists(), params] as const,
    details: () => [...queryKeys.example.all, "detail"] as const,
    detail: (id: string | number) =>
      [...queryKeys.example.details(), id] as const,
  },
} as const;

export type QueryKeys = typeof queryKeys;
