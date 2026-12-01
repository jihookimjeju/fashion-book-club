import { describe, expect, it } from "vitest";
import { ERASER, addPoint, hasDrawing, strokePath, toArtPoint, undo, type Stroke } from "./drawing";

const art = { w: 1414, h: 2000 };

describe("직접 그리기", () => {
  it("화면 좌표를 원본 그림 좌표로 바꾼다", () => {
    const rect = { left: 100, top: 50, width: 707, height: 1000 }; // 절반 크기로 보이는 중
    expect(toArtPoint(100, 50, rect, art)).toEqual([0, 0]);
    expect(toArtPoint(807, 1050, rect, art)).toEqual([1414, 2000]);
    expect(toArtPoint(453.5, 550, rect, art)).toEqual([707, 1000]);
  });

  it("그림 밖은 가장자리로 붙인다", () => {
    const rect = { left: 0, top: 0, width: 1414, height: 2000 };
    expect(toArtPoint(-50, 3000, rect, art)).toEqual([0, 2000]);
    expect(toArtPoint(10, 10, { left: 0, top: 0, width: 0, height: 0 }, art)).toEqual([0, 0]);
  });

  it("너무 가까운 점은 건너뛴다", () => {
    let pts = addPoint([], [0, 0]);
    pts = addPoint(pts, [1, 1]);
    expect(pts).toHaveLength(1);
    pts = addPoint(pts, [10, 0]);
    expect(pts).toEqual([
      [0, 0],
      [10, 0],
    ]);
  });

  it("점들을 SVG 경로로 만든다", () => {
    expect(strokePath([])).toBe("");
    expect(strokePath([[5, 5]])).toMatch(/^M5,5 L/);
    expect(strokePath([[0, 0], [10, 10], [20, 0]])).toBe("M0,0 Q10,10 15,5 L20,0");
  });

  it("되돌리기와 그린 것 확인", () => {
    const a: Stroke = { color: "#1d1d1d", size: 10, points: [[0, 0]] };
    const e: Stroke = { color: ERASER, size: 10, points: [[0, 0]] };
    const list = [a, e];
    expect(undo(list)).toEqual([a]);
    expect(list).toHaveLength(2); // 원본은 그대로
    expect(hasDrawing([e])).toBe(false);
    expect(hasDrawing(list)).toBe(true);
  });
});
