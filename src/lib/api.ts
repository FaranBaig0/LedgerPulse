/**
 * Base URL for backend API requests from the Next.js frontend.
 * Falls back to localhost:4000 in local development.
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "");

/**
 * Builds a full backend API URL from an API path (e.g. "/api/v1/auth/login").
 */
export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}
