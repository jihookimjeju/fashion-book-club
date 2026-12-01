// 갤러리에 올리는 글 · 사진 규칙. 서버와 화면이 같은 규칙을 씁니다 (순수 함수).

export const LIMITS = {
  nickname: 20,
  book: 40,
  caption: 120,
  /** 화면에서 줄인 뒤 올리므로 이 정도면 넉넉합니다 */
  bytes: 4 * 1024 * 1024,
  /** 긴 변 기준 최대 픽셀 */
  side: 1600,
} as const;

export type ImageType = "image/jpeg" | "image/png" | "image/webp";

/** 파일 앞부분(매직 바이트)으로 진짜 그림 파일인지 확인합니다. 확장자는 믿지 않습니다. */
export function detectImageType(bytes: Uint8Array): ImageType | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => bytes[i] === b)) return "image/png";
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  )
    return "image/webp";
  return null;
}

/** 앞뒤 공백 · 줄바꿈 · 보이지 않는 문자를 정리하고 길이를 자릅니다. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** 별명을 비워 두면 이렇게 보여 줍니다 */
export const ANON = "익명의 패독모";

export type Submission = { nickname: string; book: string; caption: string; consent: boolean };

/** 문제가 없으면 빈 배열, 있으면 화면에 보여 줄 문장 목록 */
export function validateSubmission(s: Submission, image: { bytes: number; type: ImageType | null }): string[] {
  const errors: string[] = [];
  if (!s.consent) errors.push("갤러리 공개에 동의해 주세요.");
  if (!image.type) errors.push("JPG · PNG · WEBP 사진만 올릴 수 있어요.");
  if (image.bytes <= 0) errors.push("사진을 골라 주세요.");
  if (image.bytes > LIMITS.bytes) errors.push("사진이 너무 커요. (4MB 이하)");
  return errors;
}

/** 긴 변이 max 를 넘지 않도록 줄인 크기 (비율 유지, 키우지는 않음) */
export function fitSize(w: number, h: number, max: number = LIMITS.side): { w: number; h: number } {
  if (w <= 0 || h <= 0) return { w: 0, h: 0 };
  const s = Math.min(1, max / Math.max(w, h));
  return { w: Math.round(w * s), h: Math.round(h * s) };
}

/**
 * 아주 단순한 올리기 횟수 제한 (같은 곳에서 window 동안 max 번).
 * 서버가 여러 대면 정확하지 않지만, 장난 연속 올리기는 막아 줍니다.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(
    private max: number,
    private windowMs: number,
  ) {}

  allow(key: string, now: number = Date.now()): boolean {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.max) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    return true;
  }
}

export type GalleryStatus = "pending" | "approved" | "hidden";
export const STATUSES: GalleryStatus[] = ["pending", "approved", "hidden"];

export function isStatus(v: unknown): v is GalleryStatus {
  return typeof v === "string" && (STATUSES as string[]).includes(v);
}

/** 화면에 보여 줄 갤러리 한 장 (비밀 값은 빼고) */
export type PublicItem = {
  id: string;
  nickname: string;
  book: string;
  caption: string;
  createdAt: string;
  status: GalleryStatus;
  imageUrl: string;
};
