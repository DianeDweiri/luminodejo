export const s = (v: unknown) => (v == null ? "" : String(v));
export function when(v: unknown, utc = false) {
  if (!v) return "";
  const d = new Date(v as string);
  if (Number.isNaN(d.getTime())) return s(v);
  return d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", ...(utc ? { timeZone: "UTC" } : {}) });
}
