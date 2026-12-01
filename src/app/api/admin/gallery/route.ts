// 운영진: 상태별 사진 목록(GET ?status=pending), 승인 · 숨기기 · 지우기(POST)
import { NextResponse } from "next/server";
import { isStatus } from "@/lib/galleryRules";
import { isAdmin } from "@/lib/server/adminAuth";
import { getStore, storeKind, toPublic } from "@/lib/server/galleryStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const denied = () => NextResponse.json({ error: "운영진만 볼 수 있어요." }, { status: 401 });

export async function GET(req: Request) {
  if (!isAdmin(req)) return denied();
  const status = new URL(req.url).searchParams.get("status") ?? "pending";
  if (!isStatus(status)) return NextResponse.json({ error: "상태 값이 이상해요." }, { status: 400 });
  const items = await getStore().list(status, 200);
  return NextResponse.json({ items: items.map(toPublic), storage: storeKind() });
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return denied();
  const body = (await req.json().catch(() => null)) as { id?: unknown; action?: unknown } | null;
  const id = typeof body?.id === "string" ? body.id : "";
  const action = body?.action;
  const store = getStore();
  if (!id || !(await store.get(id))) return NextResponse.json({ error: "사진을 찾을 수 없어요." }, { status: 404 });

  if (action === "approve") await store.setStatus(id, "approved");
  else if (action === "hide") await store.setStatus(id, "hidden");
  else if (action === "pending") await store.setStatus(id, "pending");
  else if (action === "delete") await store.remove(id);
  else return NextResponse.json({ error: "할 일이 이상해요." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
