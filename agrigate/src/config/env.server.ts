import "server-only";

/** Server-only environment variables. Importing this file from a client component fails the build. */
export const serverEnv = {
  contactWebhookUrl: process.env.CONTACT_WEBHOOK_URL?.trim() || undefined,
  isProduction: process.env.NODE_ENV === "production",
} as const;
