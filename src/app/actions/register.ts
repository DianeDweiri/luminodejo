"use server";

import { clientKey } from "@/lib/auth";
import { insertRegistration, recentRegistrations } from "@/lib/queries";

type State = {
  ok?: boolean;
  error?: "invalid" | "email" | "phone" | "limit" | "closed" | "full" | "failed";
};

const oneLine = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function registerForEvent(_prev: State, formData: FormData): Promise<State> {
  // honeypot: real people never fill this hidden field
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const eventId = Number(formData.get("eventId"));
  const name = oneLine(formData.get("name"), 80);
  const email = oneLine(formData.get("email"), 120).toLowerCase();
  const phone = oneLine(formData.get("phone"), 25);

  if (!Number.isInteger(eventId) || eventId < 1 || name.length < 2) return { error: "invalid" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };
  if (!/^\+?[0-9 ()-]{7,20}$/.test(phone)) return { error: "phone" };

  try {
    const key = await clientKey();
    if ((await recentRegistrations(key, 60)) >= 10) return { error: "limit" };
    const result = await insertRegistration({ eventId, name, email, phone, key });
    return result === "ok" ? { ok: true } : { error: result };
  } catch (e) {
    console.error("registerForEvent failed:", e);
    return { error: "failed" };
  }
}
