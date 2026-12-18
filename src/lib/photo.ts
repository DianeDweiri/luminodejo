const TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function photoId(raw: string) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export function photoResponse(photo: { data: string; type: string } | null, cache: string) {
  if (!photo || !TYPES.has(photo.type)) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(Buffer.from(photo.data, "base64")), {
    headers: {
      "content-type": photo.type,
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; sandbox",
      "cache-control": cache,
    },
  });
}
