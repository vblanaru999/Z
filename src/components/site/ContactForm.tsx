"use client";

import { FormEvent, useState } from "react";

export function ContactForm({
  submitLabel = "Submit",
  tone = "light",
}: {
  submitLabel?: string;
  tone?: "light" | "orange";
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Name, email, and a message are required.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="df-stack-form">
      <input name="name" placeholder="Name" aria-label="Name" />
      <input name="phone" placeholder="Phone" aria-label="Phone" />
      <input name="email" type="email" placeholder="Email" aria-label="Email" />
      <textarea name="message" placeholder="Message" aria-label="Message" />
      {error ? <p className="df-error">{error}</p> : null}
      {sent ? <p className="df-success">Thanks. This demo keeps the message on this page and does not send email.</p> : null}
      <button type="submit" className={tone === "orange" ? "df-btn" : "df-btn light"}>
        {submitLabel}
      </button>
    </form>
  );
}
