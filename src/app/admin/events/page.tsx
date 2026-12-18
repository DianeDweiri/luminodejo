import { Plus, Save, Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listEvents, listRegistrations, type EventRow } from "@/lib/queries";
import { removeEvent, removeRegistration, saveEvent } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, Field, Notice, PageTitle, btnDanger, btnPrimary, btnSun, card, input } from "@/components/admin/ui";
import { s, when } from "@/components/admin/fmt";
import ShareLinks from "@/components/admin/ShareLinks";

const summary = "flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 [&::-webkit-details-marker]:hidden";

function local(v: EventRow["starts_at"]) {
  if (!v) return "";
  if (v instanceof Date) return v.toISOString().slice(0, 16);
  return String(v).replace(" ", "T").slice(0, 16);
}

function EventForm({ e }: { e?: EventRow }) {
  return (
    <form action={saveEvent} className="flex flex-col gap-4 p-5">
      {e && <input type="hidden" name="id" value={e.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title (English)"><input name="title_en" defaultValue={e?.title_en} required className={input} /></Field>
        <Field label="Title (Arabic)"><input name="title_ar" dir="rtl" defaultValue={e?.title_ar} className={input} /></Field>
        <Field label="Details (English)"><textarea name="text_en" rows={3} defaultValue={e?.text_en} className={input} /></Field>
        <Field label="Details (Arabic)"><textarea name="text_ar" dir="rtl" rows={3} defaultValue={e?.text_ar} className={input} /></Field>
        <Field label="Place (English)"><input name="place_en" defaultValue={e?.place_en} className={input} /></Field>
        <Field label="Place (Arabic)"><input name="place_ar" dir="rtl" defaultValue={e?.place_ar} className={input} /></Field>
        <Field label="Starts"><input name="starts" type="datetime-local" defaultValue={local(e?.starts_at ?? null)} className={input} /></Field>
        <Field label="Capacity" hint="Leave empty for unlimited"><input name="capacity" type="number" min={1} defaultValue={e?.capacity ?? ""} className={input} /></Field>
      </div>
      <label className="flex items-center gap-2 text-sm font-bold">
        <input type="checkbox" name="published" defaultChecked={e?.published ?? true} className="size-4 accent-[var(--color-brand)]" />
        Published (visible on the site)
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className={btnPrimary}>
          {e ? <Save size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {e ? "Save changes" : "Add event"}
        </button>
        {e && (
          <ConfirmButton formAction={removeEvent} message={`Delete "${e.title_en}" and its registrations?`} className={btnDanger}>
            <Trash2 size={16} aria-hidden="true" /> Delete
          </ConfirmButton>
        )}
      </div>
    </form>
  );
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const events = await listEvents().catch(() => []);
  const regs = await Promise.all(events.map((e) => listRegistrations(e.id).catch(() => [])));
  return (
    <>
      <PageTitle>Events</PageTitle>
      {sp.saved && <Notice tone="ok">Saved.</Notice>}
      {sp.error && <Notice tone="bad">Couldn&apos;t save. Check the English title and try again.</Notice>}

      <details className={`${card} mb-8`}>
        <summary className={`${summary} font-bold`}><span className={btnSun}>+ New event</span></summary>
        <EventForm />
      </details>

      <div className="flex flex-col gap-4">
        {events.map((e, i) => (
          <details key={e.id} className={card}>
            <summary className={summary}>
              <strong className="text-lg">{e.title_en}</strong>
              {!e.published && <Badge className="bg-neutral-200">Hidden</Badge>}
              <Badge className="bg-sun">{e.taken}{e.capacity ? ` / ${e.capacity}` : ""} registered</Badge>
              <span className="ms-auto text-xs text-ink/60">{when(e.starts_at, true)}</span>
            </summary>
            <ShareLinks id={e.id} published={e.published} />
            <EventForm e={e} />
            <div className="border-t-2 border-line p-5">
              <h3 className="mb-3 font-display text-2xl text-brand">Registrations</h3>
              {regs[i].length === 0 ? (
                <p className="text-sm">No registrations yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {regs[i].map((r) => (
                        <tr key={s(r.id)} className="border-b border-line/20">
                          <td className="py-2 pe-3 font-bold">{s(r.name)}</td>
                          <td className="pe-3" dir="ltr">{s(r.email)}</td>
                          <td className="pe-3" dir="ltr">{s(r.phone)}</td>
                          <td className="pe-3 text-xs text-ink/60">{when(r.created_at)}</td>
                          <td>
                            <form action={removeRegistration}>
                              <input type="hidden" name="id" value={s(r.id)} />
                              <ConfirmButton message="Remove this registration?" className="text-xs font-bold text-red-700 underline">
                                Remove
                              </ConfirmButton>
                            </form>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
