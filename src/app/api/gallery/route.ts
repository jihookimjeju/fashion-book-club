// 갤러리: 공개된 사진 목록(GET), 새 사진 올리기(POST)
// 저장하면 바로 갤러리에 공개됩니다. 이상한 사진은 운영진 화면(/admin)에서 숨길 수 있어요.
import { NextResponse } from "next/server";
import { ANON, LIMITS, RateLimiter, cleanText, detectImageType, validateSubmission } from "@/lib/galleryRules";
import { getStore, hashToken, newIds, storeKind, toPublic } from "@/lib/server/galleryStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 같은 곳에서 10분에 5장까지
const limiter = new RateLimiter(5, 10 * 60 * 1000);

export async function GET() {
  try {
    const items = await getStore().list("approved", 60);
    return NextResponse.json({ items: items.map(toPublic) });
  } catch {
    return NextResponse.json({ error: "갤러리를 불러오지 못했어요." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  // 배포 서버(Vercel)에는 파일을 오래 저장할 수 없어서, Supabase 를 잇기 전에는 저장을 잠시 막아 둡니다.
  if (process.env.VERCEL && storeKind() === "local") {
    return NextResponse.json({ error: "갤러리 저장은 곧 열려요! 지금은 카드를 내 기기에 저장해 주세요." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!limiter.allow(ip)) {
    return NextResponse.json({ error: "조금 뒤에 다시 올려 주세요." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "올린 내용을 읽지 못했어요." }, { status: 400 });
  }

  const file = form.get("image");
  const bytes = file instanceof Blob && file.size <= LIMITS.bytes ? new Uint8Array(await file.arrayBuffer()) : new Uint8Array();
  const type = detectImageType(bytes);
  const sub = {
    nickname: cleanText(form.get("nickname"), LIMITS.nickname) || ANON,
    book: cleanText(form.get("book"), LIMITS.book),
    caption: cleanText(form.get("caption"), LIMITS.caption),
    consent: form.get("consent") === "yes",
  };
  const errors = validateSubmission(sub, { bytes: file instanceof Blob ? file.size : 0, type });
  if (errors.length || !type) {
    return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  }

  const { id, deleteToken } = newIds();
  try {
    await getStore().create(
      {
        id,
        nickname: sub.nickname,
        book: sub.book,
        caption: sub.caption,
        mime: type,
        status: "approved",
        deleteTokenHash: hashToken(deleteToken),
        createdAt: new Date().toISOString(),
      },
      bytes,
    );
  } catch {
    return NextResponse.json({ error: "사진을 저장하지 못했어요. 잠시 뒤 다시 해 주세요." }, { status: 500 });
  }
  // 지우기 열쇠는 이 응답에서 한 번만 돌려줍니다 (서버에는 해시만 남겨요).
  return NextResponse.json({ id, deleteToken, status: "approved" }, { status: 201 });
}
