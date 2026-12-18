import { Download, Plus, Save, Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listCrew, type CrewRow } from "@/lib/queries";
import { importCrew, removeCrew, saveCrew } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, Field, Notice, PageTitle, btnDanger, btnGhost, btnPrimary, card, input } from "@/components/admin/ui";

const notices: Record<string, { tone: "ok" | "bad"; text: string }> = {
  saved: { tone: "ok", text: "Saved." },
  name: { tone: "bad", text: "Please enter the English name." },
  "too-big": { tone: "bad", text: "That photo is over 2 MB, so it wasn't uploaded. The rest was saved." },
  "bad-type": { tone: "bad", text: "Only PNG, JPG or WebP photos are allowed. The rest was saved." },
  failed: { tone: "bad", text: "Something went wrong while saving. Please try again." },
};

const summary = "flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 [&::-webkit-details-marker]:hidden";

function CrewForm({ c, next }: { c?: CrewRow; next: number }) {
  const preview = c ? (c.uploaded ? `/admin/photo/${c.id}?v=${c.v}` : c.image_path) : "";
  return (
    <form action={saveCrew} className="flex flex-col gap-4 p-5">
      {c && <input type="hidden" name="id" value={c.id} />}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name (English)">
          <input name="name_en" required maxLength={80} defaultValue={c?.name_en} className={input} />
        </Field>
        <Field label="Name (Arabic)">
          <input name="name_ar" dir="rtl" maxLength={80} defaultValue={c?.name_ar} className={input} />
        </Field>
        <Field label="Role (English)">
          <input name="role_en" maxLength={80} defaultValue={c?.role_en} className={input} />
        </Field>
        <Field label="Role (Arabic)">
          <input name="role_ar" dir="rtl" maxLength={80} defaultValue={c?.role_ar} className={input} />
        </Field>
        <Field label="Speech bubble (English)" hint="Short, in their own voice.">
          <textarea name="bio_en" rows={4} maxLength={400} defaultValue={c?.bio_en} className={input} />
        </Field>
        <Field label="Speech bubble (Arabic)">
          <textarea name="bio_ar" dir="rtl" rows={4} maxLength={400} defaultValue={c?.bio_ar} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-[160px_1fr]">
        <Field label="Order" hint="Lowest shows first">
          <input name="position" type="number" defaultValue={c?.position ?? next} className={input} />
        </Field>
        <Field label="Photo" hint="PNG, JPG or WebP, up to 2 MB. A cut-out with a transparent background looks best.">
          <input
            name="photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className={`${input} file:mr-3 file:rounded-full file:border-2 file:border-[#2a0a33] file:bg-[#ffd23f] file:px-3 file:py-1 file:font-bold`}
          />
        </Field>
      </div>

      {preview && (
        <div className="flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt=""
            className="h-28 w-28 rounded-xl border-2 border-[#2a0a33] bg-[#fff6cc] object-contain"
          />
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" name="remove_photo" value="1" className="h-5 w-5 accent-[#6b2fa3]" />
            Remove current photo
          </label>
        </div>
      )}

      <label className="flex items-center gap-3 font-semibold">
        <input
          type="checkbox"
          name="published"
          defaultChecked={c ? c.published : true}
          className="h-5 w-5 accent-[#6b2fa3]"
        />
        Show on the website
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={btnPrimary}>
          {c ? <Save size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {c ? "Save changes" : "Add member"}
        </button>
        {c && (
          <ConfirmButton
            formAction={removeCrew}
            message={`Delete ${c.name_en} from the crew?`}
            className={btnDanger}
          >
            <Trash2 size={16} aria-hidden="true" /> Delete
          </ConfirmButton>
        )}
      </div>
    </form>
  );
}

export default async function AdminCrew({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const notice = sp.notice ? notices[sp.notice] : undefined;

  let crew: CrewRow[] = [];
  let dbError = false;
  try {
    crew = await listCrew();
  } catch (e) {
    console.error("listCrew failed:", e);
    dbError = true;
  }

  return (
    <div>
      <PageTitle>Crew</PageTitle>

      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}
      {dbError && <Notice tone="bad">Can&apos;t reach the database, or the crew table is missing.</Notice>}

      {!dbError && crew.length === 0 && (
        <form action={importCrew} className={`${card} mb-6 flex flex-wrap items-center gap-4 p-5`}>
          <p className="flex-1 font-semibold">
            The crew table is empty, so the site is showing the crew written in the code. Import it
            here to edit everything from the admin.
          </p>
          <button type="submit" className={btnGhost}>
            <Download size={16} aria-hidden="true" /> Import current crew
          </button>
        </form>
      )}

      <details className={`${card} mb-8`}>
        <summary className={`${summary} text-lg font-black`}>
          <Plus size={20} aria-hidden="true" /> Add a crew member
        </summary>
        <CrewForm next={crew.length + 1} />
      </details>

      <div className="flex flex-col gap-6">
        {crew.map((c) => (
          <details key={c.id} className={card}>
            <summary className={summary}>
              <span className="text-lg font-black">{c.name_en}</span>
              {!c.published && <Badge className="bg-neutral-200">Hidden</Badge>}
              <span className="ml-auto text-sm font-semibold opacity-80">
                #{c.position} / {c.role_en}
              </span>
            </summary>
            <CrewForm c={c} next={crew.length + 1} />
          </details>
        ))}
      </div>
    </div>
  );
}
