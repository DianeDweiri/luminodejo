import { Download, Plus, Save, Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listProjects, type ProjectRow } from "@/lib/queries";
import { iconKeys } from "@/data/projects";
import { importProjects, removeProject, saveProject } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, Field, Notice, PageTitle, btnDanger, btnGhost, btnPrimary, card, input } from "@/components/admin/ui";

const notices: Record<string, { tone: "ok" | "bad"; text: string }> = {
  saved: { tone: "ok", text: "Saved." },
  name: { tone: "bad", text: "Please enter the English title." },
  "too-big": { tone: "bad", text: "That image is over 2 MB, so it wasn't uploaded. The rest was saved." },
  "bad-type": { tone: "bad", text: "Only PNG, JPG or WebP images are allowed. The rest was saved." },
  failed: { tone: "bad", text: "Something went wrong while saving. Please try again." },
};

const summary = "flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 [&::-webkit-details-marker]:hidden";

function ProjectForm({ p, next }: { p?: ProjectRow; next: number }) {
  const preview = p?.uploaded ? `/admin/project-image/${p.id}?v=${p.v}` : "";
  return (
    <form action={saveProject} className="flex flex-col gap-4 p-5">
      {p && <input type="hidden" name="id" value={p.id} />}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title (English)">
          <input name="title_en" required maxLength={120} defaultValue={p?.title_en} className={input} />
        </Field>
        <Field label="Title (Arabic)">
          <input name="title_ar" dir="rtl" maxLength={120} defaultValue={p?.title_ar} className={input} />
        </Field>
        <Field label="Description (English)">
          <textarea name="text_en" rows={3} maxLength={600} defaultValue={p?.text_en} className={input} />
        </Field>
        <Field label="Description (Arabic)">
          <textarea name="text_ar" dir="rtl" rows={3} maxLength={600} defaultValue={p?.text_ar} className={input} />
        </Field>
        <Field label="Label (English)" hint="Small sticker, e.g. Experiment, Community, Lab">
          <input name="tag_en" maxLength={40} defaultValue={p?.tag_en} className={input} />
        </Field>
        <Field label="Label (Arabic)">
          <input name="tag_ar" dir="rtl" maxLength={40} defaultValue={p?.tag_ar} className={input} />
        </Field>
        <Field label="Button text (English)" hint="Empty = &quot;Visit&quot;">
          <input name="button_en" maxLength={40} defaultValue={p?.button_en} className={input} />
        </Field>
        <Field label="Button text (Arabic)">
          <input name="button_ar" dir="rtl" maxLength={40} defaultValue={p?.button_ar} className={input} />
        </Field>
        <Field label="Link (English)" hint="Empty = the card has no button">
          <input name="url_en" maxLength={300} dir="ltr" defaultValue={p?.url_en} placeholder="https://..." className={input} />
        </Field>
        <Field label="Link (Arabic)" hint="Optional. Empty = Arabic visitors use the English link.">
          <input name="url_ar" maxLength={300} dir="ltr" defaultValue={p?.url_ar} placeholder="https://..." className={input} />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-[200px_140px_1fr]">
        <Field label="Icon" hint="Shown when there is no image">
          <select name="icon" defaultValue={p?.icon ?? "rocket"} className={input}>
            {iconKeys.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </Field>
        <Field label="Order" hint="Lowest first">
          <input name="position" type="number" defaultValue={p?.position ?? next} className={input} />
        </Field>
        <Field label="Image" hint="PNG, JPG or WebP, up to 2 MB. A 16:9 screenshot works best.">
          <input
            name="image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className={`${input} file:mr-3 file:rounded-full file:border-2 file:border-[#2a0a33] file:bg-[#ffd23f] file:px-3 file:py-1 file:font-bold`}
          />
        </Field>
      </div>

      {preview && (
        <div className="flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="" className="h-24 w-40 rounded-xl border-2 border-[#2a0a33] bg-[#fff6cc] object-cover" />
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" name="remove_image" value="1" className="h-5 w-5 accent-[#6b2fa3]" />
            Remove current image
          </label>
        </div>
      )}

      <label className="flex items-center gap-3 font-semibold">
        <input type="checkbox" name="published" defaultChecked={p ? p.published : true} className="h-5 w-5 accent-[#6b2fa3]" />
        Show on the website
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className={btnPrimary}>
          {p ? <Save size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {p ? "Save changes" : "Add project"}
        </button>
        {p && (
          <ConfirmButton formAction={removeProject} message={`Delete "${p.title_en}"?`} className={btnDanger}>
            <Trash2 size={16} aria-hidden="true" /> Delete
          </ConfirmButton>
        )}
      </div>
    </form>
  );
}

export default async function AdminProjects({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const notice = sp.notice ? notices[sp.notice] : undefined;

  let projects: ProjectRow[] = [];
  let dbError = false;
  try {
    projects = await listProjects();
  } catch (e) {
    console.error("listProjects failed:", e);
    dbError = true;
  }

  return (
    <div>
      <PageTitle>Projects</PageTitle>

      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}
      {dbError && <Notice tone="bad">Can&apos;t reach the database, or the projects table is missing.</Notice>}

      {!dbError && projects.length === 0 && (
        <form action={importProjects} className={`${card} mb-6 flex flex-wrap items-center gap-4 p-5`}>
          <p className="flex-1 font-semibold">
            The projects table is empty, so the site is showing the built-in list. Import it here to
            edit everything from the admin.
          </p>
          <button type="submit" className={btnGhost}>
            <Download size={16} aria-hidden="true" /> Import current projects
          </button>
        </form>
      )}

      <details className={`${card} mb-8`}>
        <summary className={`${summary} text-lg font-black`}>
          <Plus size={20} aria-hidden="true" /> Add a project
        </summary>
        <ProjectForm next={projects.length + 1} />
      </details>

      <div className="flex flex-col gap-6">
        {projects.map((p) => (
          <details key={p.id} className={card}>
            <summary className={summary}>
              <span className="text-lg font-black">{p.title_en}</span>
              {!p.published && <Badge className="bg-neutral-200">Hidden</Badge>}
              <span className="ml-auto text-sm font-semibold opacity-80">
                #{p.position} / {p.tag_en || "no label"}
              </span>
            </summary>
            <ProjectForm p={p} next={projects.length + 1} />
          </details>
        ))}
      </div>
    </div>
  );
}
