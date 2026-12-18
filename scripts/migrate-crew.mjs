import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing.");
  process.exit(1);
}
const sql = neon(url);

await sql`create table if not exists crew (
  id serial primary key,
  name_en text not null,
  name_ar text not null default '',
  role_en text not null default '',
  role_ar text not null default '',
  bio_en text not null default '',
  bio_ar text not null default '',
  image_path text not null default '',
  photo_data text,
  photo_type text not null default '',
  photo_v int not null default 0,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
)`;

console.log("Done: crew table is ready.");
