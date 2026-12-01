// 내가 올린 사진 상태 보기(GET) · 지우기(DELETE). 올릴 때 받은 지우기 열쇠가 있어야 합니다.
import { NextResponse } from "next/server";
import { getStore, toPublic, tokenMatches } from "@/lib/server/galleryStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

async function own(req: Request, id: string) {
  const token = req.headers.get("x-delete-token") ?? "";
  const item = await getStore().get(id);
  return item && token && tokenMatches(token, item.deleteTokenHash) ? item : null;
}

export async function GET(req: Request, { params }: Ctx) {
  const item = await own(req, (await params).id);
  if (!item) return NextResponse.json({ error: "찾을 수 없어요." }, { status: 404 });
  return NextResponse.json({ item: toPublic(item) });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { id } = await params;
  const item = await own(req, id);
  if (!item) return NextResponse.json({ error: "지울 수 없어요." }, { status: 404 });
  await getStore().remove(id);
  return NextResponse.json({ ok: true });
}
