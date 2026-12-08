/**
 * Single place where public environment variables are read.
 * Only NEXT_PUBLIC_* values are exposed to the browser.
 * Server-only variables live in `src/config/env.server.ts`.
 */
export const env = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;
