"use server";

import { headers } from "next/headers";
import { createMailer } from "../lib/mailer";
import {
  contactInquiry,
  honeypotFilled,
  SITE_MAIL_TO,
  websiteMailResult,
  type ContactInquiry,
  type SiteFormResult,
} from "../lib/site-forms";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

async function clientKey(): Promise<string> {
  const headerStore = await headers();
  return (
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip")?.trim() ||
    "local"
  );
}

function allow(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

async function sendInquiry(inquiry: ContactInquiry): Promise<SiteFormResult> {
  try {
    const mailer = createMailer(process.env);
    const result = await mailer.send({
      to: SITE_MAIL_TO,
      subject: inquiry.subject,
      text: `${inquiry.text}\n\nReply to: ${inquiry.replyTo}`,
      replyTo: inquiry.replyTo,
    });
    return websiteMailResult(result);
  } catch {
    return { ok: false, error: "The message could not be sent. Please call the office." };
  }
}

export async function submitContactForm(data: FormData): Promise<SiteFormResult> {
  if (honeypotFilled(data)) return { ok: true };
  const parsed = contactInquiry(data);
  if ("error" in parsed) return { ok: false, error: parsed.error };
  if (!(await allow(await clientKey()))) {
    return { ok: false, error: "Please wait a few minutes before sending another message." };
  }
  return sendInquiry(parsed);
}
