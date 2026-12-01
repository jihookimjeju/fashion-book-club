// 운영 확인: 서버가 살아 있는지, DB(표) · 사진 폴더가 붙었는지, 환경변수가 '있는지'만 알려 줍니다.
// 비밀 값 자체는 절대 내보내지 않습니다.
import { NextResponse } from "next/server";
import { checkHealth } from "@/lib/server/galleryStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const health = await checkHealth();
  const env = {
    SUPABASE_URL: Boolean(process.env.SUPABASE_URL),
    SUPABASE_SERVICE_ROLE_KEY: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    ADMIN_TOKEN: Boolean(process.env.ADMIN_TOKEN && process.env.ADMIN_TOKEN.length >= 12),
  };
  const ok = health.table === "ok" && (health.storage === "local" || health.bucket === "ok");
  return NextResponse.json({ ok, ...health, env, time: new Date().toISOString() }, { status: ok ? 200 : 503 });
}
