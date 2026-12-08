"use client";

import type { FormEvent } from "react";
import { useActionState } from "react";

import { submitContactMessage } from "@/features/contact/actions";
import { CONTACT_LIMITS, initialContactState, type ContactField } from "@/features/contact/schema";
import { cn } from "@/lib/cn";

interface FieldProps {
  name: ContactField;
  label: string;
  placeholder: string;
  type?: "text" | "email";
  multiline?: boolean;
  wide?: boolean;
  error?: string;
  defaultValue?: string;
  maxLength: number;
  autoComplete?: string;
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  multiline,
  wide,
  error,
  defaultValue,
  maxLength,
  autoComplete,
}: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    placeholder,
    defaultValue,
    maxLength,
    required: true,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <div className={cn("contact-field", wide && "contact-field-wide")}>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={4} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p id={errorId} className="contact-field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactMessage, initialContactState);
  const { errors, values } = state;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void formAction(new FormData(event.currentTarget));
  }

  return (
    <form className="contact-form" action={formAction} onSubmit={handleSubmit} aria-busy={pending}>
      <Field
        name="name"
        label="Your Full Name"
        placeholder="Enter your full name"
        autoComplete="name"
        maxLength={CONTACT_LIMITS.name.max}
        defaultValue={values?.name}
        error={errors?.name}
      />
      <Field
        name="email"
        type="email"
        label="Email Address"
        placeholder="Enter your email address"
        autoComplete="email"
        maxLength={CONTACT_LIMITS.email.max}
        defaultValue={values?.email}
        error={errors?.email}
      />
      <Field
        name="subject"
        label="Subject"
        placeholder="Enter your subject......."
        wide
        maxLength={CONTACT_LIMITS.subject.max}
        defaultValue={values?.subject}
        error={errors?.subject}
      />
      <Field
        name="description"
        label="Description"
        placeholder="Enter your message"
        multiline
        wide
        maxLength={CONTACT_LIMITS.description.max}
        defaultValue={values?.description}
        error={errors?.description}
      />

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div className="contact-hp" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Submit"}
      </button>

      {state.status !== "idle" && state.message && (
        <p
          className={cn("contact-form-status", `is-${state.status}`)}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
