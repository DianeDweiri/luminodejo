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

/* ---------------- events ---------------- */

export type EventRow = {
  id: number;
  title_en: string;
  title_ar: string;
  text_en: string;
  text_ar: string;
  place_en: string;
  place_ar: string;
  starts_at: string | Date | null;
  capacity: number | null;
  published: boolean;
  taken: number;
};

const eventSelect = `select e.id, e.title_en, e.title_ar, e.text_en, e.text_ar, e.place_en, e.place_ar,
  e.starts_at, e.capacity, e.published,
  (select count(*)::int from registrations r where r.event_id = e.id) as taken
  from events e`;

export async function listPublicEvents(): Promise<EventRow[]> {
  const rows = await sql().query(`${eventSelect} where e.published
    order by e.starts_at is null, e.starts_at asc limit 20`);
  return rows as unknown as EventRow[];
}

export async function listEvents(): Promise<EventRow[]> {
  const rows = await sql().query(`${eventSelect} order by e.starts_at desc nulls first, e.id desc`);
  return rows as unknown as EventRow[];
}

export async function getEvent(id: number): Promise<EventRow | null> {
  const rows = await sql().query(`${eventSelect} where e.id = $1`, [id]);
  return (rows[0] as unknown as EventRow) ?? null;
}

export async function saveEvent(e: {
  id?: number;
  title_en: string;
  title_ar: string;
  text_en: string;
  text_ar: string;
  place_en: string;
  place_ar: string;
  starts_local: string | null; // "YYYY-MM-DDTHH:mm", Amman time
  capacity: number | null;
  published: boolean;
}) {
  const q = sql();
  if (e.id) {
    await q`update events set title_en = ${e.title_en}, title_ar = ${e.title_ar}, text_en = ${e.text_en},
      text_ar = ${e.text_ar}, place_en = ${e.place_en}, place_ar = ${e.place_ar},
      starts_at = (${e.starts_local}::text)::timestamp at time zone 'Asia/Amman',
      capacity = ${e.capacity}, published = ${e.published} where id = ${e.id}`;
    return e.id;
  }
  const r = await q`insert into events (title_en, title_ar, text_en, text_ar, place_en, place_ar, starts_at, capacity, published)
    values (${e.title_en}, ${e.title_ar}, ${e.text_en}, ${e.text_ar}, ${e.place_en}, ${e.place_ar},
      (${e.starts_local}::text)::timestamp at time zone 'Asia/Amman', ${e.capacity}, ${e.published})
    returning id`;
  return Number(r[0].id);
}

export async function deleteEvent(id: number) {
  await sql()`delete from events where id = ${id}`;
}

/* ---------------- registrations ---------------- */

export async function recentRegistrations(key: string, minutes: number) {
  const r = await sql()`select count(*)::int as n from registrations
    where ip = ${key} and created_at > now() - make_interval(mins => ${minutes})`;
  return Number(r[0].n);
}

export async function insertRegistration(x: {
  eventId: number;
  name: string;
  email: string;
  phone: string;
  key: string;
}): Promise<"ok" | "closed" | "full"> {
  const q = sql();
  // one statement, so two people can't take the last seat together
  const added = await q`insert into registrations (event_id, name, email, phone, ip)
    select e.id, ${x.name}, ${x.email}, ${x.phone}, ${x.key} from events e
    where e.id = ${x.eventId} and e.published
      and (e.starts_at is null or e.starts_at > now())
      and (e.capacity is null or (select count(*) from registrations r where r.event_id = e.id) < e.capacity)
    on conflict (event_id, email) do nothing returning id`;
  if (added.length) return "ok";

  const dup = await q`select 1 from registrations where event_id = ${x.eventId} and email = ${x.email}`;
  if (dup.length) return "ok"; // already registered

  const ev = await q`select 1 from events where id = ${x.eventId} and published
    and (starts_at is null or starts_at > now())`;
  return ev.length ? "full" : "closed";
}

export async function listRegistrations(eventId: number): Promise<Row[]> {
  return await sql()`select id, name, email, phone, created_at from registrations
    where event_id = ${eventId} order by created_at desc`;
}

export async function deleteRegistration(id: number) {
  await sql()`delete from registrations where id = ${id}`;
}

/* ---------------- projects (experiments, communities, labs) ---------------- */

export type ProjectRow = {
  id: number;
  icon: string;
  title_en: string;
  title_ar: string;
  text_en: string;
  text_ar: string;
  tag_en: string;
  tag_ar: string;
  button_en: string;
  button_ar: string;
  url_en: string;
  url_ar: string;
  position: number;
  published: boolean;
  uploaded: boolean; // has an uploaded image
  v: number; // image version, for cache busting
};

const toProject = (r: Row): ProjectRow => ({
  id: Number(r.id),
  icon: String(r.icon),
  title_en: String(r.title_en),
  title_ar: String(r.title_ar),
  text_en: String(r.text_en),
  text_ar: String(r.text_ar),
  tag_en: String(r.tag_en),
  tag_ar: String(r.tag_ar),
  button_en: String(r.button_en),
  button_ar: String(r.button_ar),
  url_en: String(r.url_en),
  url_ar: String(r.url_ar),
  position: Number(r.position),
  published: Boolean(r.published),
  uploaded: Boolean(r.has_photo),
  v: Number(r.photo_v ?? 0),
});

export async function listProjects() {
  const rows = await sql()`select id, icon, title_en, title_ar, text_en, text_ar, tag_en, tag_ar,
    button_en, button_ar, url_en, url_ar, photo_v, position, published,
    (photo_data is not null) as has_photo
    from projects order by position asc, id asc`;
  return rows.map(toProject);
}

// total = every row (even hidden ones); rows = only what visitors may see
export async function listPublicProjects(): Promise<{ total: number; rows: ProjectRow[] } | null> {
  try {
    const q = sql();
    const [count, rows] = await Promise.all([
      q`select count(*)::int as n from projects`,
      q`select id, icon, title_en, title_ar, text_en, text_ar, tag_en, tag_ar,
          button_en, button_ar, url_en, url_ar, photo_v, position, published,
          (photo_data is not null) as has_photo
        from projects where published order by position asc, id asc`,
    ]);
    return { total: Number(count[0].n), rows: rows.map(toProject) };
  } catch (e) {
    console.error("listPublicProjects failed:", e);
    return null;
  }
}

export async function getProjectImage(id: number, includeHidden: boolean) {
  const rows = await sql()`select photo_data, photo_type from projects
    where id = ${id} and photo_data is not null and (published or ${includeHidden}::boolean)`;
  return rows[0] ? { data: String(rows[0].photo_data), type: String(rows[0].photo_type) } : null;
}

export async function saveProject(p: {
  id?: number;
  icon: string;
  title_en: string;
  title_ar: string;
  text_en: string;
  text_ar: string;
  tag_en: string;
  tag_ar: string;
  button_en: string;
  button_ar: string;
  url_en: string;
  url_ar: string;
  position: number;
  published: boolean;
}): Promise<number> {
  const q = sql();
  if (p.id) {
    await q`update projects set icon = ${p.icon},
      title_en = ${p.title_en}, title_ar = ${p.title_ar},
      text_en = ${p.text_en}, text_ar = ${p.text_ar},
      tag_en = ${p.tag_en}, tag_ar = ${p.tag_ar},
      button_en = ${p.button_en}, button_ar = ${p.button_ar},
      url_en = ${p.url_en}, url_ar = ${p.url_ar},
      position = ${p.position}, published = ${p.published}
      where id = ${p.id}`;
    return p.id;
  }
  const rows = await q`insert into projects
    (icon, title_en, title_ar, text_en, text_ar, tag_en, tag_ar, button_en, button_ar,
     url_en, url_ar, position, published)
    values (${p.icon}, ${p.title_en}, ${p.title_ar}, ${p.text_en}, ${p.text_ar},
      ${p.tag_en}, ${p.tag_ar}, ${p.button_en}, ${p.button_ar},
      ${p.url_en}, ${p.url_ar}, ${p.position}, ${p.published})
    returning id`;
  return Number(rows[0].id);
}

export async function setProjectImage(id: number, data: string, type: string) {
  await sql()`update projects set photo_data = ${data}, photo_type = ${type},
    photo_v = photo_v + 1 where id = ${id}`;
}

export async function clearProjectImage(id: number) {
  await sql()`update projects set photo_data = null, photo_type = '',
    photo_v = photo_v + 1 where id = ${id}`;
}

export async function deleteProject(id: number) {
  await sql()`delete from projects where id = ${id}`;
}

// only fills an EMPTY table, so it can never overwrite your edits
export async function seedProjects(
  list: {
    icon: string;
    title_en: string;
    title_ar: string;
    text_en: string;
    text_ar: string;
    tag_en: string;
    tag_ar: string;
    button_en: string;
    button_ar: string;
    url_en: string;
    url_ar: string;
    position: number;
  }[]
) {
  const q = sql();
  const rows = await q`select count(*)::int as n from projects`;
  if (Number(rows[0].n) > 0) return;
  for (const p of list) {
    await q`insert into projects
      (icon, title_en, title_ar, text_en, text_ar, tag_en, tag_ar, button_en, button_ar,
       url_en, url_ar, position)
      values (${p.icon}, ${p.title_en}, ${p.title_ar}, ${p.text_en}, ${p.text_ar},
        ${p.tag_en}, ${p.tag_ar}, ${p.button_en}, ${p.button_ar},
        ${p.url_en}, ${p.url_ar}, ${p.position})`;
  }
}

/* ---------------- dashboard ---------------- */

export async function dashboardCounts() {
  const rows = await sql()`select
    (select count(*)::int from applications where status = 'new') as new_apps,
    (select count(*)::int from messages where not is_read) as unread,
    (select count(*)::int from events
       where published and (starts_at is null or starts_at > now())) as upcoming,
    (select count(*)::int from registrations) as regs`;
  const r = rows[0];
  return {
    newApps: Number(r.new_apps),
    unread: Number(r.unread),
    upcoming: Number(r.upcoming),
    regs: Number(r.regs),
  };
}
