// Browser-only: shrink an uploaded sketch/screenshot to a JPEG data URL small
// enough to post straight to /api/create-chat (no object storage needed).
const MAX_SIDE = 1280;

export async function sketchToDataUrl(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
    throw new Error("Use a PNG, JPEG or WebP image");
  }
  if (file.size > 15 * 1024 * 1024) throw new Error("Image is over 15 MB");

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("Could not read that image");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  // Transparent PNGs would turn black as JPEG; sketches are on white paper.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}
