import { neon } from "@neondatabase/serverless";
import { randomBytes, scryptSync } from "node:crypto";

const email = (process.env.NEW_ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = process.env.NEW_ADMIN_PASSWORD ?? "";

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("That email address doesn't look right.");
  process.exit(1);
}
if (password.length < 10) {
  console.error("The password needs at least 10 characters.");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const hash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;

const sql = neon(process.env.DATABASE_URL);
await sql`insert into admins (email, password_hash) values (${email}, ${hash})
          on conflict (email) do update set password_hash = excluded.password_hash`;
console.log("Admin saved: " + email);
