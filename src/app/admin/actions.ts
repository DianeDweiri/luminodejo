"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  checkLogin,
  clientKey,
  createSession,
  destroySession,
  hashKey,
  hashPassword,
  requireAdmin,
} from "@/lib/auth";
import * as db from "@/lib/queries";
import { builtInProjects, iconKeys } from "@/data/projects";
import { extra, voice } from "@/data/data";

const text = (f: FormData, k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);

/* ---------------- auth ---------------- */

export async function login(
  _prev: { error?: string },
  formData: FormData
): Promise<{ error?: string }> {
  const email = text(formData, "email", 200).toLowerCase();
  const password = String(formData.get("password") ?? "").slice(0, 200);
  const subjects = [await clientKey(), hashKey("email", email)];

  try {
    const [byClient, byEmail] = await Promise.all(subjects.map((s) => db.failedLogins(s, 15)));
    if (byClient >= 5 || byEmail >= 10) return { error: "Too many attempts. Try again in 15 minutes." };
  } catch (e) {
    console.error("login throttle failed:", e);
    return { error: "Can't reach the database right now." };
  }

  let ok = false;
  try {
    ok = await checkLogin(email, password);
  } catch (e) {
    console.error("login failed:", e);
    return { error: "Can't reach the database right now." };
  }

  if (!ok) {
    try {
      await db.recordFailedLogin(subjects);
    } catch {
      /* ignore */
    }
    await new Promise((r) => setTimeout(r, 700));
    return { error: "Wrong email or password." };
  }

  try {
    await db.clearFailedLogins(subjects[0]);
  } catch {
    /* ignore */
  }
  await createSession(email);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function changePassword(
  _prev: { error?: string; ok?: boolean },
  formData: FormData
): Promise<{ error?: string; ok?: boolean }> {
  const email = await requireAdmin();
  const current = String(formData.get("current") ?? "").slice(0, 200);
  const next = String(formData.get("next") ?? "").slice(0, 200);
  const again = String(formData.get("again") ?? "").slice(0, 200);

  if (next.length < 10) return { error: "The new password needs at least 10 characters." };
  if (next !== again) return { error: "The two new passwords don't match." };

  const subject = hashKey("email", email);
  if ((await db.failedLogins(subject, 15)) >= 10) return { error: "Too many attempts. Try again later." };
  if (!(await checkLogin(email, current))) {
    await db.recordFailedLogin([subject]);
    return { error: "Your current password is wrong." };
  }

  await db.setAdminHash(email, await hashPassword(next));
  return { ok: true };
}

/* ---------------- events ---------------- */

export async function saveEvent(formData: FormData) {
  await requireAdmin();

  const title_en = text(formData, "title_en", 120);
  if (!title_en) redirect("/admin/events?error=1");

  const startsRaw = text(formData, "starts", 16);
  const validDate =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(startsRaw) && !Number.isNaN(Date.parse(`${startsRaw}:00Z`));
  const capRaw = Number.parseInt(text(formData, "capacity", 6), 10);

  let failed = false;
  try {
    await db.saveEvent({
      id: Number(formData.get("id")) || undefined,
      title_en,
      title_ar: text(formData, "title_ar", 120),
      text_en: text(formData, "text_en", 1500),
      text_ar: text(formData, "text_ar", 1500),
      place_en: text(formData, "place_en", 120),
      place_ar: text(formData, "place_ar", 120),
      starts_local: validDate ? startsRaw : null,
      capacity: Number.isFinite(capRaw) && capRaw > 0 ? Math.min(capRaw, 100000) : null,
      published: formData.get("published") === "on",
    });
  } catch (e) {
    console.error("saveEvent failed:", e);
    failed = true;
  }

  revalidatePath("/admin/events");
  redirect(failed ? "/admin/events?error=1" : "/admin/events?saved=1");
}

export async function removeEvent(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.deleteEvent(id);
  revalidatePath("/admin/events");
  redirect("/admin/events?saved=1");
}

export async function removeRegistration(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const eventId = Number(formData.get("eventId"));
  if (id) await db.deleteRegistration(id);
  revalidatePath(`/admin/events/${eventId}`);
}

/* ---------------- applications ---------------- */

export async function updateApplication(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const status = text(formData, "status", 20);
  const note = text(formData, "note", 1000);
  if (!id || !(db.APP_STATUSES as readonly string[]).includes(status)) return;
  await db.setApplication(id, status, note);
  revalidatePath("/admin/applications");
  revalidatePath("/admin");
}

export async function removeApplication(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.deleteApplication(id);
  revalidatePath("/admin/applications");
  revalidatePath("/admin");
}

/* ---------------- messages ---------------- */

export async function toggleRead(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.setMessageRead(id, formData.get("read") === "1");
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function removeMessage(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.deleteMessage(id);
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

/* ---------------- crew ---------------- */

const MAX_PHOTO = 2 * 1024 * 1024;

function photoType(b: Uint8Array): "image/png" | "image/jpeg" | "image/webp" | null {
  const is = (i: number, ...v: number[]) => v.every((x, k) => b[i + k] === x);
  if (is(0, 0x89, 0x50, 0x4e, 0x47)) return "image/png";
  if (is(0, 0xff, 0xd8, 0xff)) return "image/jpeg";
  if (is(0, 0x52, 0x49, 0x46, 0x46) && is(8, 0x57, 0x45, 0x42, 0x50)) return "image/webp";
  return null;
}

export async function saveCrew(formData: FormData) {
  await requireAdmin();

  const name_en = text(formData, "name_en", 80);
  if (!name_en) redirect("/admin/crew?notice=name");

  let notice = "";
  try {
    const id = await db.saveCrew({
      id: Number(formData.get("id")) || undefined,
      name_en,
      name_ar: text(formData, "name_ar", 80),
      role_en: text(formData, "role_en", 80),
      role_ar: text(formData, "role_ar", 80),
      bio_en: text(formData, "bio_en", 400),
      bio_ar: text(formData, "bio_ar", 400),
      position: Number(formData.get("position")) || 0,
      published: formData.get("published") === "on",
    });

    if (formData.get("remove_photo") === "1") await db.clearCrewPhoto(id);

    const file = formData.get("photo");
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_PHOTO) {
        notice = "too-big";
      } else {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const type = photoType(bytes);
        if (!type) notice = "bad-type";
        else await db.setCrewPhoto(id, Buffer.from(bytes).toString("base64"), type);
      }
    }
  } catch (e) {
    console.error("saveCrew failed:", e);
    notice = "failed";
  }

  revalidatePath("/admin/crew");
  redirect(notice ? `/admin/crew?notice=${notice}` : "/admin/crew?notice=saved");
}

export async function removeCrew(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.deleteCrew(id);
  revalidatePath("/admin/crew");
  redirect("/admin/crew?notice=saved");
}

// copies the crew that is currently written in data.ts (only into an empty table)
export async function importCrew() {
  await requireAdmin();
  const list = extra.en.crew.map((en, i) => {
    const ar = extra.ar.crew.find((x) => x.img === en.img) ?? extra.ar.crew[i] ?? en;
    const key = en.img as keyof typeof voice.en.crew;
    return {
      name_en: en.name,
      name_ar: ar.name,
      role_en: en.role,
      role_ar: ar.role,
      bio_en: voice.en.crew[key] ?? "",
      bio_ar: voice.ar.crew[key] ?? "",
      image_path: `/crew/${en.img === "diane" ? "diane-guide" : en.img}.png`,
      position: i + 1,
    };
  });
  await db.seedCrew(list);
  revalidatePath("/admin/crew");
  redirect("/admin/crew?notice=saved");
}

/* ---------------- projects ---------------- */

// only http(s) links are allowed
function cleanUrl(input: string) {
  if (!input) return "";
  const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  try {
    const u = new URL(withProto);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

export async function saveProject(formData: FormData) {
  await requireAdmin();

  const title_en = text(formData, "title_en", 120);
  if (!title_en) redirect("/admin/projects?notice=name");

  const iconRaw = text(formData, "icon", 20);
  const icon = (iconKeys as readonly string[]).includes(iconRaw) ? iconRaw : "rocket";

  let notice = "";
  try {
    const id = await db.saveProject({
      id: Number(formData.get("id")) || undefined,
      icon,
      title_en,
      title_ar: text(formData, "title_ar", 120),
      text_en: text(formData, "text_en", 600),
      text_ar: text(formData, "text_ar", 600),
      tag_en: text(formData, "tag_en", 40),
      tag_ar: text(formData, "tag_ar", 40),
      button_en: text(formData, "button_en", 40),
      button_ar: text(formData, "button_ar", 40),
      url_en: cleanUrl(text(formData, "url_en", 300)),
      url_ar: cleanUrl(text(formData, "url_ar", 300)),
      position: Number(formData.get("position")) || 0,
      published: formData.get("published") === "on",
    });

    if (formData.get("remove_image") === "1") await db.clearProjectImage(id);

    const file = formData.get("image");
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_PHOTO) {
        notice = "too-big";
      } else {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const type = photoType(bytes);
        if (!type) notice = "bad-type";
        else await db.setProjectImage(id, Buffer.from(bytes).toString("base64"), type);
      }
    }
  } catch (e) {
    console.error("saveProject failed:", e);
    notice = "failed";
  }

  revalidatePath("/admin/projects");
  redirect(notice ? `/admin/projects?notice=${notice}` : "/admin/projects?notice=saved");
}

export async function removeProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.deleteProject(id);
  revalidatePath("/admin/projects");
  redirect("/admin/projects?notice=saved");
}

// copies the built-in list (only into an empty table)
export async function importProjects() {
  await requireAdmin();
  await db.seedProjects(builtInProjects().map((p, i) => ({ ...p, position: i + 1 })));
  revalidatePath("/admin/projects");
  redirect("/admin/projects?notice=saved");
}
