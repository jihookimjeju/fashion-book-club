// 캐릭터 위에 직접 그리기: 선(stroke) 데이터와 계산 (순수 함수).
// 좌표는 캐릭터 원본 그림(1414 × 2000) 기준이라, 화면 크기가 달라도 같은 자리에 그려집니다.

export type Point = [number, number];
export type Stroke = { color: string; size: number; points: Point[] };

/** 지우개: 흰색으로 칠하면 '곱하기' 합성에서 아무 색도 없는 것과 같아져 지운 것처럼 보입니다. */
export const ERASER = "#ffffff";

export const PEN_SIZES = [
  { label: "가는 펜", size: 14 },
  { label: "중간 펜", size: 32 },
  { label: "굵은 붓", size: 70 },
] as const;

/** 노트에 쓰인 색 (검정 · 노랑 · 분홍 · 갈색 · 연두 · 파랑 · 빨강) */
export const PEN_COLORS = ["#1d1d1d", "#fcca3f", "#c8509b", "#8c5a2b", "#8cc63f", "#4a6fd1", "#e8483b"] as const;

/** 화면에서 누른 자리 → 원본 그림 좌표 (그림 밖이면 가장자리로 붙입니다) */
export function toArtPoint(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  art: { w: number; h: number },
): Point {
  if (rect.width <= 0 || rect.height <= 0) return [0, 0];
  const x = ((clientX - rect.left) / rect.width) * art.w;
  const y = ((clientY - rect.top) / rect.height) * art.h;
  const clamp = (v: number, max: number) => Math.round(Math.min(max, Math.max(0, v)));
  return [clamp(x, art.w), clamp(y, art.h)];
}

/** 너무 가까운 점은 건너뛰어 선을 가볍게 합니다 (손떨림도 조금 줄어요). */
export function addPoint(points: Point[], p: Point, minGap = 4): Point[] {
  const last = points[points.length - 1];
  if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < minGap) return points;
  return [...points, p];
}

/** 점들을 부드러운 SVG 경로로 (가운데 점을 이어 곡선으로). 점 하나면 작은 점을 찍습니다. */
export function strokePath(points: Point[]): string {
  if (points.length === 0) return "";
  const [x0, y0] = points[0];
  if (points.length === 1) return `M${x0},${y0} L${x0 + 0.1},${y0 + 0.1}`;
  let d = `M${x0},${y0}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += ` Q${x},${y} ${Math.round((x + nx) / 2)},${Math.round((y + ny) / 2)}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx},${ly}`;
}

/** 마지막 선 하나 되돌리기 (원본은 그대로) */
export function undo(strokes: readonly Stroke[]): Stroke[] {
  return strokes.slice(0, -1);
}

/** 그린 게 있는지 (지우개만 쓴 건 그린 걸로 치지 않음) */
export function hasDrawing(strokes: readonly Stroke[]): boolean {
  return strokes.some((s) => s.color !== ERASER && s.points.length > 0);
}
