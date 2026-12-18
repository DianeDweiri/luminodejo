import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing. Run: node --env-file=.env.local scripts/setup-db.mjs");
  process.exit(1);
}
const sql = neon(url);

await sql`create table if not exists admins (
  email text primary key,
  password_hash text not null,
  created_at timestamptz not null default now()
)`;

await sql`create table if not exists login_attempts (
  subject text not null,
  created_at timestamptz not null default now()
)`;
await sql`create index if not exists login_attempts_idx on login_attempts (subject, created_at)`;

await sql`create table if not exists events (
  id serial primary key,
  title_en text not null,
  title_ar text not null default '',
  text_en text not null default '',
  text_ar text not null default '',
  place_en text not null default '',
  place_ar text not null default '',
  starts_at timestamptz,
  capacity int,
  published boolean not null default true,
  created_at timestamptz not null default now()
)`;

await sql`create table if not exists registrations (
  id serial primary key,
  event_id int not null references events(id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  ip text not null default '',
  created_at timestamptz not null default now(),
  unique (event_id, email)
)`;
await sql`create index if not exists registrations_ip_idx on registrations (ip, created_at)`;

await sql`create table if not exists applications (
  id serial primary key,
  role text not null,
  name text not null,
  email text not null,
  phone text not null,
  why text not null,
  status text not null default 'new',
  note text not null default '',
  ip text not null default '',
  created_at timestamptz not null default now()
)`;
await sql`create index if not exists applications_created_idx on applications (created_at desc)`;
await sql`create index if not exists applications_ip_idx on applications (ip, created_at)`;

await sql`create table if not exists messages (
  id serial primary key,
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  ip text not null default '',
  created_at timestamptz not null default now()
)`;
await sql`create index if not exists messages_ip_idx on messages (ip, created_at)`;

console.log("Done: all tables are ready.");
