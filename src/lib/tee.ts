// 티셔츠 시안: 실제 패션독서모임 티셔츠(노란 바탕, 손글씨 Fashion BOOK CLUB.)의 배치를 따릅니다.
// 여기는 계산만 하고, 그리기는 lib/teeCanvas.ts 에서 합니다.

export const TEE_SIZE = 1080;

export const TEE_COLORS = [
  { name: "패독모 노랑", hex: "#f7c948" },
  { name: "흰색", hex: "#ffffff" },
  { name: "라임", hex: "#c4f25a" },
  { name: "하늘", hex: "#9cc7f2" },
  { name: "먹색", hex: "#2a2a2a" },
] as const;

export type Glyph = { ch: string; x: number; y: number; rot: number };

/**
 * 글자 하나하나의 자리 (1080 × 1080 기준).
 * - Fashion : 캐릭터 머리 위로 살짝 물결치며 오른쪽으로
 * - BOOK    : 오른쪽에서 아래로 한 글자씩
 * - CLUB.   : 그 아래 가로로
 */
export function teeGlyphs(): Glyph[] {
  const out: Glyph[] = [];
  [..."Fashion"].forEach((ch, i) => {
    out.push({ ch, x: 395 + i * 40, y: 392 + Math.sin(i * 0.9) * 8 + i * 4, rot: (i % 2 ? 1 : -1) * 0.08 });
  });
  [..."BOOK"].forEach((ch, i) => {
    out.push({ ch, x: 655, y: 470 + i * 50, rot: 0 });
  });
  [..."CLUB."].forEach((ch, i) => {
    out.push({ ch, x: 655 + i * 38, y: 700, rot: 0 });
  });
  return out;
}

/** 저장할 파일 이름 "패독모-티셔츠-20261201.png" */
export function teeFileName(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `패독모-티셔츠-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}.png`;
}

/** 티셔츠 실루엣 (1080 기준 SVG path). 목 · 소매 · 몸판 */
export const TEE_PATH =
  "M372,150 Q540,238 708,150 L930,232 Q990,258 1040,400 L1060,468 L882,540 L860,478 L862,1000 Q540,1022 218,1000 L220,478 L198,540 L20,468 L40,400 Q90,258 150,232 Z";
