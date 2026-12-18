import { requireAdmin } from "@/lib/auth";
import { APP_STATUSES, listApplications } from "@/lib/queries";
import { removeApplication, updateApplication } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, PageTitle, btnDanger, btnPrimary, card, input } from "@/components/admin/ui";
import { s, when } from "@/components/admin/fmt";

const tint: Record<string, string> = {
  new: "bg-sun",
  reviewing: "bg-panel",
  accepted: "bg-green-200",
  declined: "bg-red-200",
};

export default async function ApplicationsPage() {
  await requireAdmin();
  const rows = await listApplications().catch(() => []);
  return (
    <>
      <PageTitle>Applications</PageTitle>
      {rows.length === 0 && <div className={`${card} p-6 text-sm font-semibold`}>No applications yet.</div>}
      <div className="flex flex-col gap-4">
        {rows.map((a) => (
          <article key={s(a.id)} className={`${card} p-5`}>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <strong>{s(a.name)}</strong>
              <Badge className="bg-white">{s(a.role)}</Badge>
              <Badge className={tint[s(a.status)] ?? "bg-white"}>{s(a.status)}</Badge>
              <span className="ms-auto text-xs text-ink/60">{when(a.created_at)}</span>
            </div>
            <div className="mb-2 flex flex-wrap gap-4 text-sm" dir="ltr">
              <a className="text-brand underline" href={`mailto:${s(a.email)}`}>{s(a.email)}</a>
              {s(a.phone) && <a className="text-brand underline" href={`tel:${s(a.phone)}`}>{s(a.phone)}</a>}
            </div>
            <p className="whitespace-pre-wrap text-sm">{s(a.why)}</p>
            <form action={updateApplication} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
              <input type="hidden" name="id" value={s(a.id)} />
              <select name="status" defaultValue={s(a.status)} className={`${input} sm:w-44`}>
                {APP_STATUSES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              <input name="note" defaultValue={s(a.note)} placeholder="Private note" className={input} />
              <button type="submit" className={btnPrimary}>Save</button>
              <ConfirmButton formAction={removeApplication} message="Delete this application?" className={btnDanger}>
                Delete
              </ConfirmButton>
            </form>
          </article>
        ))}
      </div>
    </>
  );
}
