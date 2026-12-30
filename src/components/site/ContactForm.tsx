"use client";

import { FormEvent, useState } from "react";
import { submitContactForm } from "../../app/site-actions";

export function ContactForm({
  submitLabel = "Submit",
  tone = "light",
}: {
  submitLabel?: string;
  tone?: "light" | "orange";
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setError("");
    setSent(false);
    try {
      const result = await submitContactForm(new FormData(form));
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setError("The message could not be sent. Please call the office.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="df-stack-form">
      <input name="name" placeholder="Name" aria-label="Name" required />
      <input name="phone" placeholder="Phone" aria-label="Phone" />
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <textarea name="message" placeholder="Message" aria-label="Message" required />
      <input
        className="df-hp"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      {error ? <p className="df-error">{error}</p> : null}
      {sent ? <p className="df-success">Thanks. Your message was sent to the office.</p> : null}
      <button type="submit" className={tone === "orange" ? "df-btn" : "df-btn light"} disabled={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
