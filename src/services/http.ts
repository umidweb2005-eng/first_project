/**
 * HTTP client scaffold.
 *
 * FOUNDATION ONLY — INTENTIONALLY NOT WIRED TO A BACKEND.
 *
 * The backend API is still under active development. This file defines the
 * *shape* of the future typed fetch wrapper (base URL, JSON handling, error
 * normalization) so that when endpoints are ready, feature services can adopt
 * it without re-architecting. It deliberately does not call any real endpoints.
 */

/** Normalized API error thrown by the client (shape only; not yet used). */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Base URL placeholder; sourced from env when the API exists. */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export interface RequestOptions extends RequestInit {
  /** Query params serialized onto the URL. */
  params?: Record<string, string | number | boolean | undefined>;
}

/**
 * Typed fetch wrapper. Not called anywhere yet — provided as the future
 * convention. Guards against accidental use before the API base URL is set.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(
      "API base URL is not configured. The backend is not yet integrated.",
      0
    );
  }

  const { params, headers, ...rest } = options;
  const url = new URL(path.replace(/^\//, ""), `${API_BASE_URL}/`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url.toString(), {
    headers: { "Content-Type": "application/json", ...headers },
    ...rest,
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const body = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw new ApiError(
      typeof body === "object" && body && "message" in body
        ? String((body as { message: unknown }).message)
        : response.statusText,
      response.status,
      body
    );
  }

  return body as T;
}
