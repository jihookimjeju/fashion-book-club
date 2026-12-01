// 운영진 확인 (서버 전용). ADMIN_TOKEN 환경변수와 같은 열쇠를 가진 요청만 통과합니다.
import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

export function isAdmin(req: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  // 열쇠를 정하지 않았으면 운영진 기능을 아예 닫아 둡니다.
  if (!expected || expected.length < 12) return false;
  const given = req.headers.get("x-admin-token") ?? "";
  // 길이가 달라도 비교 시간이 같도록 해시끼리 비교합니다.
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
