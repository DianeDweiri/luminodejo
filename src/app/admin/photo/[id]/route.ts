import { currentAdmin } from "@/lib/auth";
import { getCrewPhoto } from "@/lib/queries";
import { photoId, photoResponse } from "@/lib/photo";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentAdmin())) return new Response("Unauthorized", { status: 401 });
  const id = photoId((await params).id);
  if (!id) return new Response("Not found", { status: 404 });
  const photo = await getCrewPhoto(id, true).catch(() => null);
  return photoResponse(photo, "private, no-store");
}
