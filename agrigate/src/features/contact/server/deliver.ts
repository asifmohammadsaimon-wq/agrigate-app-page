import "server-only";

import { serverEnv } from "@/config/env.server";
import type { ContactValues } from "@/features/contact/schema";

/**
 * Hands a validated contact message to the outside world.
 *
 * Production: POSTs JSON to CONTACT_WEBHOOK_URL (Slack/Teams/Zapier/Make or your own API).
 * If the variable is missing in production this throws, so the visitor sees an error
 * instead of a fake "message sent".
 * Development: logs the message to the server console.
 */
export async function deliverContactMessage(message: ContactValues): Promise<void> {
  const url = serverEnv.contactWebhookUrl;

  if (!url) {
    if (serverEnv.isProduction) throw new Error("CONTACT_WEBHOOK_URL is not configured");
    console.info("[contact] message received (no webhook configured)", message);
    return;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      ...message,
      // `text` makes the payload work out of the box with Slack-style incoming webhooks.
      text: `New Agrigate inquiry from ${message.name} <${message.email}>\n*${message.subject}*\n${message.description}`,
      submittedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Contact webhook responded with ${response.status}`);
}
