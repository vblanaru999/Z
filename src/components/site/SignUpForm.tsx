"use client";

import { FormEvent, useState } from "react";

const CHOICES = [
  {
    name: "provider",
    label: "I would Like Delivery Force to become our last mile delivery provider",
  },
  {
    name: "nextday",
    label: "My customer needs for our product to arrive next day.",
  },
  {
    name: "professional",
    label:
      "I would like your company act on behalf of ours and when delivering the package behave very professional.",
  },
] as const;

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
    if (data.get("robot") !== "on") {
      setError("Confirm that you are not a robot.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="df-signup-form" onSubmit={onSubmit}>
      <input name="first" placeholder="First Name" aria-label="First Name" required />
      <input name="last" placeholder="Last Name" aria-label="Last Name" />
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <input name="phone" placeholder="Phone Number" aria-label="Phone Number" />
      <div className="df-signup-choices">
        {CHOICES.map((choice) => (
          <label key={choice.name}>
            <input type="checkbox" name={choice.name} />
            <span>{choice.label}</span>
          </label>
        ))}
      </div>
      <input name="start" placeholder="When Would You Like Us to Start" aria-label="When Would You Like Us to Start" />
      <label className="df-robot">
        <input type="checkbox" name="robot" />
        <span>I'm not a robot</span>
      </label>
      {error ? <p className="df-error">{error}</p> : null}
      {sent ? <p className="df-success">Thanks. This demo form stays on the page and does not open an account.</p> : null}
      <button type="submit" className="df-btn">
        Submit
      </button>
    </form>
  );
}
