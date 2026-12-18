import { neon } from "@neondatabase/serverless";
import { events } from "@/data/data";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const phone = String(body?.phone ?? "").trim();
  const eventId = String(body?.eventId ?? "");

  const valid =
    name.length >= 2 && name.length <= 80 &&
    email.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    /^\+?[0-9 ()-]{7,20}$/.test(phone) &&
    events.some((e) => e.id === eventId);
  if (!valid) return Response.json({ ok: false }, { status: 400 });

  const sql = neon(process.env.DATABASE_URL!);
  await sql`INSERT INTO registrations (event_id, name, email, phone)
            VALUES (${eventId}, ${name}, ${email}, ${phone})
            ON CONFLICT (event_id, email) DO NOTHING`;
  return Response.json({ ok: true });
}
