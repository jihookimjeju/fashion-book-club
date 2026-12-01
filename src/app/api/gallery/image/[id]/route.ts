// 갤러리 사진 파일. 승인된 사진은 누구나, 확인 중인 사진은 올린 사람(지우기 열쇠)이나 운영진만 볼 수 있어요.
import { isAdmin } from "@/lib/server/adminAuth";
import { getStore, tokenMatches } from "@/lib/server/galleryStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const store = getStore();
  const item = await store.get(id);
  if (!item) return new Response("Not found", { status: 404 });

  const url = new URL(req.url);
  const token = url.searchParams.get("t") ?? "";
  const allowed =
    item.status === "approved" || isAdmin(req) || (token !== "" && tokenMatches(token, item.deleteTokenHash));
  if (!allowed) return new Response("Not found", { status: 404 });

  const bytes = await store.readImage(item);
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(new Blob([bytes as BlobPart], { type: item.mime }), {
    headers: {
      "content-type": item.mime,
      // 승인된 사진만 오래 담아 둡니다
      "cache-control": item.status === "approved" ? "public, max-age=3600" : "private, no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
