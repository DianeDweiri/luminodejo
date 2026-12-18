"use server";

import { after } from "next/server";
import { clientKey } from "@/lib/auth";
import { esc, sendMail } from "@/lib/mail";
import { insertApplication, recentApplications } from "@/lib/queries";
import { roleIds, roles } from "@/data/join";

type State = {
  ok?: boolean;
  error?: "invalid" | "email" | "phone" | "role" | "agree" | "limit" | "failed";
};

const oneLine = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function apply(_prev: State, formData: FormData): Promise<State> {
  // honeypot: real people never fill this hidden field
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const name = oneLine(formData.get("name"), 80);
  const email = oneLine(formData.get("email"), 120);
  const phone = oneLine(formData.get("phone"), 25);
  const role = String(formData.get("role") ?? "");
  const why = String(formData.get("why") ?? "").trim().slice(0, 1500);
  const agree = formData.get("agree") === "on";

  if (name.length < 2 || why.length < 20) return { error: "invalid" };
  if (!(roleIds as readonly string[]).includes(role)) return { error: "role" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };
  if (!/^\+?[0-9 ()-]{7,20}$/.test(phone)) return { error: "phone" };
  if (!agree) return { error: "agree" };

  const key = await clientKey();
  try {
    if ((await recentApplications(key, 60)) >= 3) return { error: "limit" };
  } catch (e) {
    console.error("rate limit check failed:", e);
  }

  const team = roles.find((r) => r.id === role)?.en.title ?? role;
  const mail = {
    subject: `Join Luminode: ${team} - ${name}`,
    replyTo: { email, name },
    html: `<div style="font-family:system-ui,sans-serif;max-width:600px">
      <h2 style="margin:0 0 12px">New application: ${esc(team)}</h2>
      <table style="border-collapse:collapse;width:100%">
        <tr><td style="padding:6px 12px 6px 0"><strong>Name</strong></td><td>${esc(name)}</td></tr>
        <tr><td style="padding:6px 12px 6px 0"><strong>Email</strong></td><td>${esc(email)}</td></tr>
        <tr><td style="padding:6px 12px 6px 0"><strong>Phone</strong></td><td>${esc(phone)}</td></tr>
        <tr><td style="padding:6px 12px 6px 0"><strong>Team</strong></td><td>${esc(team)}</td></tr>
      </table>
      <p style="margin:16px 0 4px"><strong>Why they think they fit</strong></p>
      <p style="white-space:pre-wrap;border-left:4px solid #f5b700;padding-left:12px">${esc(why)}</p>
    </div>`,
  };

  let saved = false;
  try {
    await insertApplication({ role, name, email, phone, why, key });
    saved = true;
  } catch (e) {
    console.error("insertApplication failed:", e);
  }

  if (saved) {
    after(async () => {
      await sendMail(mail);
    });
    return { ok: true };
  }
  return (await sendMail(mail)) ? { ok: true } : { error: "failed" };
}
