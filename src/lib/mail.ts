export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendMail(opts: {
  subject: string;
  html: string;
  replyTo?: { email: string; name: string };
}): Promise<boolean> {
  const key = process.env.BREVO_API_KEY;
  const sender = process.env.BREVO_SENDER_EMAIL;
  const to = (process.env.NOTIFY_EMAIL ?? "luminodejo@gmail.com")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  if (!key || !sender || to.length === 0) return false;

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Luminode website", email: sender },
        to: to.map((email) => ({ email })),
        ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
        subject: opts.subject,
        htmlContent: opts.html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Brevo error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("Brevo request failed:", e);
    return false;
  }
}
