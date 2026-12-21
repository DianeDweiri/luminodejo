import { getProjectImage } from "@/lib/queries";
import { photoId, photoResponse } from "@/lib/photo";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = photoId((await params).id);
  if (!id) return new Response("Not found", { status: 404 });
  const image = await getProjectImage(id, false).catch(() => null);
  return photoResponse(image, "public, max-age=31536000, immutable");
}
