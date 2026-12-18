import { sql } from "@/lib/db";
type Row = Record<string, unknown>;

/* ---------------- crew ---------------- */

export type CrewRow = {
  id: number;
  name_en: string;
  name_ar: string;
  role_en: string;
  role_ar: string;
  bio_en: string;
  bio_ar: string;
  position: number;
  published: boolean;
  uploaded: boolean; // photo stored in the database
  v: number; // photo version, for cache busting
  image_path: string; // built-in image under /public
  photo: string; // URL the public site should use ("" if none)
};

const toCrew = (r: Row): CrewRow => {
  const id = Number(r.id);
  const uploaded = Boolean(r.has_photo);
  const v = Number(r.photo_v ?? 0);
  const image_path = String(r.image_path ?? "");
  return {
    id,
    name_en: String(r.name_en),
    name_ar: String(r.name_ar),
    role_en: String(r.role_en),
    role_ar: String(r.role_ar),
    bio_en: String(r.bio_en),
    bio_ar: String(r.bio_ar),
    position: Number(r.position),
    published: Boolean(r.published),
    uploaded,
    v,
    image_path,
    photo: uploaded ? `/crew-photo/${id}?v=${v}` : image_path,
  };
};

export async function listCrew() {
  const rows = await sql()`select id, name_en, name_ar, role_en, role_ar, bio_en, bio_ar,
    image_path, photo_v, position, published, (photo_data is not null) as has_photo
    from crew order by position asc, id asc`;
  return rows.map(toCrew);
}

// total = every row (even hidden ones); rows = only what visitors may see
export async function listPublicCrew(): Promise<{ total: number; rows: CrewRow[] } | null> {
  try {
    const q = sql();
    const [count, rows] = await Promise.all([
      q`select count(*)::int as n from crew`,
      q`select id, name_en, name_ar, role_en, role_ar, bio_en, bio_ar,
          image_path, photo_v, position, published, (photo_data is not null) as has_photo
        from crew where published order by position asc, id asc`,
    ]);
    return { total: Number(count[0].n), rows: rows.map(toCrew) };
  } catch (e) {
    console.error("listPublicCrew failed:", e);
    return null;
  }
}

export async function getCrewPhoto(id: number, includeHidden: boolean) {
  const rows = await sql()`select photo_data, photo_type from crew
    where id = ${id} and photo_data is not null and (published or ${includeHidden}::boolean)`;
  return rows[0] ? { data: String(rows[0].photo_data), type: String(rows[0].photo_type) } : null;
}

export async function saveCrew(c: {
  id?: number;
  name_en: string;
  name_ar: string;
  role_en: string;
  role_ar: string;
  bio_en: string;
  bio_ar: string;
  position: number;
  published: boolean;
}): Promise<number> {
  const q = sql();
  if (c.id) {
    await q`update crew set name_en = ${c.name_en}, name_ar = ${c.name_ar},
      role_en = ${c.role_en}, role_ar = ${c.role_ar},
      bio_en = ${c.bio_en}, bio_ar = ${c.bio_ar},
      position = ${c.position}, published = ${c.published}
      where id = ${c.id}`;
    return c.id;
  }
  const rows = await q`insert into crew
    (name_en, name_ar, role_en, role_ar, bio_en, bio_ar, position, published)
    values (${c.name_en}, ${c.name_ar}, ${c.role_en}, ${c.role_ar}, ${c.bio_en}, ${c.bio_ar},
      ${c.position}, ${c.published})
    returning id`;
  return Number(rows[0].id);
}

export async function setCrewPhoto(id: number, data: string, type: string) {
  await sql()`update crew set photo_data = ${data}, photo_type = ${type},
    photo_v = photo_v + 1, image_path = '' where id = ${id}`;
}

export async function clearCrewPhoto(id: number) {
  await sql()`update crew set photo_data = null, photo_type = '',
    photo_v = photo_v + 1, image_path = '' where id = ${id}`;
}

export async function deleteCrew(id: number) {
  await sql()`delete from crew where id = ${id}`;
}

// only fills an EMPTY table, so it can never overwrite your edits
export async function seedCrew(
  list: {
    name_en: string;
    name_ar: string;
    role_en: string;
    role_ar: string;
    bio_en: string;
    bio_ar: string;
    image_path: string;
    position: number;
  }[]
) {
  const q = sql();
  const rows = await q`select count(*)::int as n from crew`;
  if (Number(rows[0].n) > 0) return;
  for (const c of list) {
    await q`insert into crew (name_en, name_ar, role_en, role_ar, bio_en, bio_ar, image_path, position)
      values (${c.name_en}, ${c.name_ar}, ${c.role_en}, ${c.role_ar}, ${c.bio_en}, ${c.bio_ar},
        ${c.image_path}, ${c.position})`;
  }
}

/* ---------------- admins and login throttle ---------------- */

export async function adminExists(email: string) {
  const r = await sql()`select 1 from admins where email = ${email} limit 1`;
  return r.length > 0;
}

export async function getAdminHash(email: string): Promise<string | null> {
  const r = await sql()`select password_hash from admins where email = ${email} limit 1`;
  return r.length ? String(r[0].password_hash) : null;
}

export async function setAdminHash(email: string, hash: string) {
  await sql()`update admins set password_hash = ${hash} where email = ${email}`;
}

export async function failedLogins(subject: string, minutes: number) {
  const r = await sql()`select count(*)::int as n from login_attempts
    where subject = ${subject} and created_at > now() - make_interval(mins => ${minutes})`;
  return Number(r[0].n);
}

export async function recordFailedLogin(subjects: string[]) {
  for (const s of subjects) await sql()`insert into login_attempts (subject) values (${s})`;
}

export async function clearFailedLogins(subject: string) {
  await sql()`delete from login_attempts where subject = ${subject}`;
}

/* ---------------- admins and login throttle ---------------- */

export async function adminExists(email: string) {
  const r = await sql()`select 1 from admins where email = ${email} limit 1`;
  return r.length > 0;
}

export async function getAdminHash(email: string): Promise<string | null> {
  const r = await sql()`select password_hash from admins where email = ${email} limit 1`;
  return r.length ? String(r[0].password_hash) : null;
}

export async function setAdminHash(email: string, hash: string) {
  await sql()`update admins set password_hash = ${hash} where email = ${email}`;
}

export async function failedLogins(subject: string, minutes: number) {
  const r = await sql()`select count(*)::int as n from login_attempts
    where subject = ${subject} and created_at > now() - make_interval(mins => ${minutes})`;
  return Number(r[0].n);
}

export async function recordFailedLogin(subjects: string[]) {
  for (const s of subjects) await sql()`insert into login_attempts (subject) values (${s})`;
}

export async function clearFailedLogins(subject: string) {
  await sql()`delete from login_attempts where subject = ${subject}`;
}

/* ---------------- messages ---------------- */

export async function recentMessages(key: string, minutes: number) {
  const r = await sql()`select count(*)::int as n from messages
    where ip = ${key} and created_at > now() - make_interval(mins => ${minutes})`;
  return Number(r[0].n);
}

export async function insertMessage(m: { name: string; email: string; message: string; key: string }) {
  await sql()`insert into messages (name, email, message, ip) values (${m.name}, ${m.email}, ${m.message}, ${m.key})`;
}

export async function listMessages(): Promise<Row[]> {
  return await sql()`select id, name, email, message, is_read, created_at from messages order by created_at desc limit 300`;
}

export async function setMessageRead(id: number, read: boolean) {
  await sql()`update messages set is_read = ${read} where id = ${id}`;
}

export async function deleteMessage(id: number) {
  await sql()`delete from messages where id = ${id}`;
}

/* ---------------- applications ---------------- */

export const APP_STATUSES = ["new", "reviewing", "accepted", "declined"] as const;

export async function recentApplications(key: string, minutes: number) {
  const r = await sql()`select count(*)::int as n from applications
    where ip = ${key} and created_at > now() - make_interval(mins => ${minutes})`;
  return Number(r[0].n);
}

export async function insertApplication(a: { role: string; name: string; email: string; phone: string; why: string; key: string }) {
  await sql()`insert into applications (role, name, email, phone, why, ip)
    values (${a.role}, ${a.name}, ${a.email}, ${a.phone}, ${a.why}, ${a.key})`;
}

export async function listApplications(): Promise<Row[]> {
  return await sql()`select id, role, name, email, phone, why, status, note, created_at from applications order by created_at desc limit 300`;
}

export async function setApplication(id: number, status: string, note: string) {
  await sql()`update applications set status = ${status}, note = ${note} where id = ${id}`;
}

export async function deleteApplication(id: number) {
  await sql()`delete from applications where id = ${id}`;
}
