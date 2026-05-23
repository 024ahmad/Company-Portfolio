"use server";

import { Resend } from "resend";

export type ContactState = {
  ok: boolean;
  message: string;
} | null;

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "devsphereslt@gmail.com";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const budget = String(formData.get("budget") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, message: "Please fill in name, email, and message." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "That email address looks invalid." };
  }

  const apiKey = process.env.RESEND_API_KEY;

  // If no API key configured yet, fail soft so the UI still works in dev.
  if (!apiKey) {
    console.warn(
      "[contact] RESEND_API_KEY not set — message received but not emailed:",
      { name, email, subject, budget, message }
    );
    return {
      ok: true,
      message:
        "Thanks! We received your message. (Email delivery will be enabled once RESEND_API_KEY is configured.)",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `DevSphere Contact <${FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: subject
        ? `[DevSphere] ${subject}`
        : `[DevSphere] New message from ${name}`,
      text: `From: ${name} <${email}>${subject ? `\nSubject: ${subject}` : ""}${budget ? `\nBudget: ${budget}` : ""}\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:560px">
          <h2 style="margin:0 0 12px">New contact message</h2>
          <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${subject ? `<p style="margin:0 0 4px"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
          ${budget ? `<p style="margin:0 0 12px"><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0" />
          <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return { ok: false, message: "Couldn't send right now. Please try again." };
    }

    return {
      ok: true,
      message: "Thanks for reaching out — we'll get back to you within 24 hours.",
    };
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
