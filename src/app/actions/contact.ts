"use server";

import { after } from "next/server";
import { clientKey } from "@/lib/auth";
import { esc, sendMail } from "@/lib/mail";
import { insertMessage, recentMessages } from "@/lib/queries";

type State = { ok?: boolean; error?: "invalid" | "email" | "limit" | "failed" };

export async function sendMessage(_prev: State, formData: FormData): Promise<State> {
  // honeypot: real people never fill this hidden field
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const name = String(formData.get("name") ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 80);
  const email = String(formData.get("email") ?? "").trim().slice(0, 120);
  const message = String(formData.get("message") ?? "").trim().slice(0, 3000);

  if (name.length < 2 || message.length < 5) return { error: "invalid" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };

  const key = await clientKey();
  try {
    if ((await recentMessages(key, 60)) >= 5) return { error: "limit" };
  } catch (e) {
    console.error("rate limit check failed:", e);
  }

  const mail = {
    subject: `Luminode website: message from ${name}`,
    replyTo: { email, name },
    html: `<div style="font-family:system-ui,sans-serif;max-width:560px">
      <h2 style="margin:0 0 12px">New message from the Luminode site</h2>
      <p><strong>${esc(name)}</strong> (${esc(email)})</p>
      <p style="white-space:pre-wrap;border-left:4px solid #f5b700;padding-left:12px">${esc(message)}</p>
    </div>`,
  };

  let saved = false;
  try {
    await insertMessage({ name, email, message, key });
    saved = true;
  } catch (e) {
    console.error("insertMessage failed:", e);
  }

  if (saved) {
    after(async () => {
      await sendMail(mail);
    });
    return { ok: true };
  }
  return (await sendMail(mail)) ? { ok: true } : { error: "failed" };
}
