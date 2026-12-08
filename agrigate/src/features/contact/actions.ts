"use server";

import { deliverContactMessage } from "@/features/contact/server/deliver";
import { type ContactFormState, validateContact } from "@/features/contact/schema";

const HONEYPOT_FIELD = "company";

export async function submitContactMessage(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const success: ContactFormState = {
    status: "success",
    message: "Thank you! Your message has been sent. We will get back to you soon.",
  };

  // Bots fill every field. Pretend it worked and drop the message.
  if (String(formData.get(HONEYPOT_FIELD) ?? "") !== "") return success;

  const result = validateContact(formData);
  if (!result.ok) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: result.errors,
      values: result.values,
    };
  }

  try {
    await deliverContactMessage(result.data);
  } catch (error) {
    console.error("[contact] delivery failed", error);
    return {
      status: "error",
      message:
        "We could not send your message right now. Please try again later or email us directly.",
      values: result.data,
    };
  }

  return success;
}
