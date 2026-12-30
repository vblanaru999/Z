import type { SendResult } from "./mailer";
import { COMPANY } from "./site-content";

export const SITE_MAIL_TO = COMPANY.email;

export type SiteFormResult = { ok: true } | { ok: false; error: string };

export type ContactInquiry = {
  subject: string;
  text: string;
  replyTo: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(data: FormData, name: string, max: number): string {
  return String(data.get(name) ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function multiline(data: FormData, name: string, max: number): string {
  return String(data.get(name) ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

export function honeypotFilled(data: FormData): boolean {
  return field(data, "company_website", 200).length > 0;
}

export function contactInquiry(data: FormData): ContactInquiry | { error: string } {
  const name = field(data, "name", 120);
  const phone = field(data, "phone", 40);
  const email = field(data, "email", 160).toLowerCase();
  const message = multiline(data, "message", 4000);
  if (!name || !email || !message) {
    return { error: "Name, email, and a message are required." };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: "Enter a valid email address." };
  }
  return {
    replyTo: email,
    subject: `Contact Our Office from ${name}`,
    text: [
      "A Contact Our Office form was submitted on the Delivery Force website.",
      "",
      `Name: ${name}`,
      `Phone: ${phone || "(not given)"}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n"),
  };
}

export function websiteMailResult(result: SendResult): SiteFormResult {
  if (result.status === "sent") return { ok: true };
  if (result.status === "saved") {
    return {
      ok: false,
      error: "The message could not be sent because email is not configured.",
    };
  }
  return { ok: false, error: "The message could not be sent. Please call the office." };
}
