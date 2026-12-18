import { requireAdmin } from "@/lib/auth";
import { listMessages } from "@/lib/queries";
import { removeMessage, toggleRead } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, PageTitle, btnDanger, btnGhost, card } from "@/components/admin/ui";
import { s, when } from "@/components/admin/fmt";

export default async function MessagesPage() {
  await requireAdmin();
  const rows = await listMessages().catch(() => []);
  return (
    <>
      <PageTitle>Messages</PageTitle>
      {rows.length === 0 && <div className={`${card} p-6 text-sm font-semibold`}>No messages yet.</div>}
      <div className="flex flex-col gap-4">
        {rows.map((m) => (
          <article key={s(m.id)} className={`${card} p-5 ${m.read ? "" : "bg-sun/40"}`}>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <strong>{s(m.name)}</strong>
              <a className="text-sm text-brand underline" dir="ltr" href={`mailto:${s(m.email)}`}>{s(m.email)}</a>
              {!m.read && <Badge className="bg-sun">New</Badge>}
              <span className="ms-auto text-xs text-ink/60">{when(m.created_at)}</span>
            </div>
            <p className="whitespace-pre-wrap text-sm">{s(m.message)}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <form action={toggleRead}>
                <input type="hidden" name="id" value={s(m.id)} />
                <input type="hidden" name="read" value={m.read ? "0" : "1"} />
                <button type="submit" className={btnGhost}>{m.read ? "Mark unread" : "Mark read"}</button>
              </form>
              <form action={removeMessage}>
                <input type="hidden" name="id" value={s(m.id)} />
                <ConfirmButton message="Delete this message?" className={btnDanger}>Delete</ConfirmButton>
              </form>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
