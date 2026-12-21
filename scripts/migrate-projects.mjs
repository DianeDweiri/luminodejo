import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing.");
  process.exit(1);
}
const sql = neon(url);

await sql`create table if not exists projects (
  id serial primary key,
  icon text not null default 'rocket',
  title_en text not null,
  title_ar text not null default '',
  text_en text not null default '',
  text_ar text not null default '',
  tag_en text not null default '',
  tag_ar text not null default '',
  button_en text not null default '',
  button_ar text not null default '',
  url_en text not null default '',
  url_ar text not null default '',
  photo_data text,
  photo_type text not null default '',
  photo_v int not null default 0,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
)`;

console.log("Done: projects table is ready.");
