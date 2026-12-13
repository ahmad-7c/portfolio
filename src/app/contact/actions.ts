"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message: string;
  fields?: { name: string; email: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Sends a contact-form message to the site owner through Resend's HTTP API.
 * The visitor's address goes in reply_to, so "Reply" in Gmail answers them.
 *
 * Needs RESEND_API_KEY on the server. CONTACT_TO and CONTACT_FROM are optional.
 */
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  const fields = { name, email, message };

  // Hidden field that people never see. Bots fill it in; pretend it worked.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "sent", message: "Thanks, your message is on its way." };
  }

  if (!name || !email || !message) {
    return { status: "error", message: "Please add your name, your email and a short message.", fields };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "That email address doesn't look right. Please check it.", fields };
  }
  if (message.length < 10) {
    return { status: "error", message: "Please write a little more, so I can reply properly.", fields };
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return {
      status: "error",
      message: `The form isn't connected yet. Please email me directly at ${site.email}.`,
      fields,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || site.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n---\nFrom: ${name}\nEmail: ${email}\nSent from the contact form on your portfolio.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Log only the status, never the key or the visitor's message.
      console.error(`Contact form: Resend responded ${res.status}`);
      return {
        status: "error",
        message: `Sorry, the message couldn't be sent. Please email me at ${site.email}.`,
        fields,
      };
    }
  } catch {
    console.error("Contact form: request to Resend failed");
    return {
      status: "error",
      message: `Sorry, the message couldn't be sent. Please email me at ${site.email}.`,
      fields,
    };
  }

  return { status: "sent", message: "Thanks, your message has been sent. I'll reply to the email you gave." };
}
