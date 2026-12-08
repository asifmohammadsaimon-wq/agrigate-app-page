export const CONTACT_FIELDS = ["name", "email", "subject", "description"] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];

export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  description: { min: 10, max: 2000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Strips control characters (keeps newlines/tabs in multi-line text). */
function clean(value: FormDataEntryValue | null, multiline = false): string {
  const text = typeof value === "string" ? value : "";
  return text
    .replace(
      multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g,
      "",
    )
    .trim();
}

export type ContactValidation =
  { ok: true; data: ContactValues } | { ok: false; values: ContactValues; errors: ContactErrors };

/** Validates the contact form on the server. Client-side attributes are only a convenience. */
export function validateContact(formData: FormData): ContactValidation {
  const values: ContactValues = {
    name: clean(formData.get("name")),
    email: clean(formData.get("email")),
    subject: clean(formData.get("subject")),
    description: clean(formData.get("description"), true),
  };
  const errors: ContactErrors = {};

  if (values.name.length < CONTACT_LIMITS.name.min) errors.name = "Please enter your full name.";
  else if (values.name.length > CONTACT_LIMITS.name.max)
    errors.name = `Name must be at most ${CONTACT_LIMITS.name.max} characters.`;

  if (!EMAIL_PATTERN.test(values.email) || values.email.length > CONTACT_LIMITS.email.max) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.length < CONTACT_LIMITS.subject.min)
    errors.subject = "Please enter a subject.";
  else if (values.subject.length > CONTACT_LIMITS.subject.max)
    errors.subject = `Subject must be at most ${CONTACT_LIMITS.subject.max} characters.`;

  if (values.description.length < CONTACT_LIMITS.description.min) {
    errors.description = `Please write at least ${CONTACT_LIMITS.description.min} characters.`;
  } else if (values.description.length > CONTACT_LIMITS.description.max) {
    errors.description = `Message must be at most ${CONTACT_LIMITS.description.max} characters.`;
  }

  return Object.keys(errors).length > 0
    ? { ok: false, values, errors }
    : { ok: true, data: values };
}

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: ContactErrors;
  values?: ContactValues;
}

export const initialContactState: ContactFormState = { status: "idle" };
