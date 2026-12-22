import { hasDatabase, q } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasDatabase() || !/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });
  const [m] = await q<{ name: string; mime: string; bytes: Buffer }>("select name, mime, bytes from media where id = $1", [id]);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(m.bytes), {
    headers: {
      "Content-Type": m.mime,
      "Cache-Control": "public, max-age=86400",
      "Content-Disposition": `${m.mime === "application/pdf" ? "attachment" : "inline"}; filename="${m.name.replace(/[^\w.-]+/g, "-")}"`,
    },
  });
}
