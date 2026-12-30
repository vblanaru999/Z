"use client";

import { FormEvent, useState } from "react";

export function SignUpForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("first") ?? "").trim() || !String(data.get("email") ?? "").trim()) {
      setError("First name and email are required.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="df-form-card" onSubmit={onSubmit}>
      <div className="df-form-grid">
        <input name="first" placeholder="First name" aria-label="First name" />
        <input name="last" placeholder="Last name" aria-label="Last name" />
      </div>
      <input name="email" type="email" placeholder="Email" aria-label="Email" style={{ marginTop: 10 }} />
      <input name="phone" placeholder="Phone" aria-label="Phone" style={{ marginTop: 10 }} />
      <label className="df-check">
        <input type="checkbox" name="ecommerce" /> E-Commerce parcels
      </label>
      <label className="df-check">
        <input type="checkbox" name="retail" /> Retail delivery
      </label>
      <label className="df-check">
        <input type="checkbox" name="dedicated" /> Dedicated route
      </label>
      <input name="start" placeholder="When Would You Like Us to Start" aria-label="Start date" />
      {error ? <p className="df-error">{error}</p> : null}
      {sent ? <p className="df-success">Thanks. This demo form stays on the page and does not open an account.</p> : null}
      <button type="submit" className="df-btn" style={{ marginTop: 12 }}>
        Submit
      </button>
    </form>
  );
}
