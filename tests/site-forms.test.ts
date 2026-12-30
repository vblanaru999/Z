import { describe, expect, it } from "vitest";
import { contactInquiry, honeypotFilled, SITE_MAIL_TO, websiteMailResult } from "../src/lib/site-forms";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("contact form email", () => {
  it("sends Contact Our Office messages to the office inbox", () => {
    expect(SITE_MAIL_TO).toBe("info@deliveryforce.net");
  });

  it("builds a contact email and rejects a missing message", () => {
    const inquiry = contactInquiry(
      form({
        name: "Alex Rivera",
        phone: "253.399.3654",
        email: "Alex@Example.com",
        message: "Need a next-day route.",
      }),
    );
    expect(inquiry).toMatchObject({
      replyTo: "alex@example.com",
      subject: "Contact Our Office from Alex Rivera",
    });
    if ("text" in inquiry) {
      expect(inquiry.text).toContain("Need a next-day route.");
    }
    expect(contactInquiry(form({ name: "Alex", email: "alex@example.com" }))).toEqual({
      error: "Name, email, and a message are required.",
    });
  });

  it("treats a filled honeypot as spam", () => {
    expect(honeypotFilled(form({ company_website: "https://spam.example" }))).toBe(true);
    expect(honeypotFilled(form({}))).toBe(false);
  });

  it("shows success only after the mailer accepts the message", () => {
    expect(websiteMailResult({ transport: "smtp2go", status: "sent", emailId: "id-1" })).toEqual({
      ok: true,
    });
    expect(websiteMailResult({ transport: "outbox", status: "saved" })).toEqual({
      ok: false,
      error: "The message could not be sent because email is not configured.",
    });
    expect(
      websiteMailResult({ transport: "smtp", status: "failed", error: "connection refused" }),
    ).toEqual({
      ok: false,
      error: "The message could not be sent. Please call the office.",
    });
  });
});
