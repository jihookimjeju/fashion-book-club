// 내 옷 사진 → 캐릭터 옷감. 사진 한가운데를 옷 모양 비율로 잘라 씁니다 (순수 계산).

/** 옷감으로 쓸 비율 (가로 ÷ 세로). 상의 · 하의 판 크기(720×580, 720×420)에 맞춤 */
export const FABRIC_ASPECT = { top: 720 / 580, bottom: 720 / 420 } as const;

/** 사진(w×h) 한가운데에서 aspect 비율로 가장 크게 잘라낼 영역 */
export function centerCrop(w: number, h: number, aspect: number): { sx: number; sy: number; sw: number; sh: number } {
  if (w <= 0 || h <= 0 || aspect <= 0) return { sx: 0, sy: 0, sw: 0, sh: 0 };
  let sw = w;
  let sh = w / aspect;
  if (sh > h) {
    sh = h;
    sw = h * aspect;
  }
  return { sx: Math.round((w - sw) / 2), sy: Math.round((h - sh) / 2), sw: Math.round(sw), sh: Math.round(sh) };
}
