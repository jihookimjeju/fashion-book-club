// 책 표지 사진에서 대표 색을 뽑고, 색을 다루는 작은 함수들.
// 사진은 브라우저 안에서만 읽고 어디에도 보내지 않습니다.

export type RGB = [number, number, number];

export function toHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
}

export function fromHex(hex: string): RGB {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** amount > 0 이면 밝게(흰색 쪽), < 0 이면 어둡게(검정 쪽). -1 ~ 1 */
export function shade(hex: string, amount: number): string {
  const [r, g, b] = fromHex(hex);
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  return toHex([r + (t - r) * p, g + (t - g) * p, b + (t - b) * p]);
}

/** 상대 밝기 (0 = 검정, 1 = 흰색) */
export function luminance(hex: string): number {
  const [r, g, b] = fromHex(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** 이 바탕색 위에 읽기 좋은 글자색 */
export function textOn(hex: string): string {
  return luminance(hex) > 0.35 ? "#161616" : "#ffffff";
}

function saturation([r, g, b]: RGB): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function distance(a: RGB, b: RGB): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

/**
 * 사진의 대표 색 count 개.
 * 비슷한 색끼리 묶어서(한 채널을 16단계로) 많이 나온 순으로 고르되,
 * 채도가 높은 색에 점수를 더 줘서 흰 종이 · 그림자 색만 나오지 않게 합니다.
 * 서로 너무 비슷한 색은 건너뜁니다.
 */
export function extractPalette(rgba: Uint8ClampedArray | Uint8Array, count = 5, minGap = 64): string[] {
  const buckets = new Map<number, { n: number; r: number; g: number; b: number }>();
  for (let i = 0; i + 3 < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const s = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    s.n++;
    s.r += r;
    s.g += g;
    s.b += b;
    buckets.set(key, s);
  }
  const ranked = [...buckets.values()]
    .map((s) => {
      const rgb: RGB = [s.r / s.n, s.g / s.n, s.b / s.n];
      return { rgb, score: s.n * (0.35 + saturation(rgb)) };
    })
    .sort((a, b) => b.score - a.score);

  const picked: RGB[] = [];
  for (const { rgb } of ranked) {
    if (picked.every((p) => distance(p, rgb) >= minGap)) picked.push(rgb);
    if (picked.length >= count) break;
  }
  return picked.map(toHex);
}
