import { describe, expect, it } from "vitest";
import { extractPalette, fromHex, luminance, shade, textOn, toHex } from "./palette";

function pixels(colors: Array<[number, number, number, number?]>, repeat: number[]): Uint8ClampedArray {
  const out: number[] = [];
  colors.forEach(([r, g, b, a = 255], i) => {
    for (let k = 0; k < repeat[i]; k++) out.push(r, g, b, a);
  });
  return new Uint8ClampedArray(out);
}

describe("색", () => {
  it("hex 와 RGB 를 오간다", () => {
    expect(toHex([255, 138, 101])).toBe("#ff8a65");
    expect(fromHex("#ff8a65")).toEqual([255, 138, 101]);
    expect(fromHex("#fff")).toEqual([255, 255, 255]);
  });

  it("밝게 · 어둡게", () => {
    expect(shade("#808080", -1)).toBe("#000000");
    expect(shade("#808080", 1)).toBe("#ffffff");
    expect(shade("#808080", 0)).toBe("#808080");
  });

  it("바탕색에 맞는 글자색", () => {
    expect(luminance("#ffffff")).toBeCloseTo(1);
    expect(textOn("#ffffff")).toBe("#161616");
    expect(textOn("#1d1d6b")).toBe("#ffffff");
  });

  it("표지에서 많이 나온 색과 진한 색을 고른다", () => {
    const data = pixels(
      [
        [250, 250, 250], // 흰 종이 (많지만 채도 0)
        [220, 40, 40], // 빨간 제목
        [30, 60, 200], // 파란 그림
      ],
      [500, 300, 200],
    );
    const pal = extractPalette(data, 3);
    expect(pal).toHaveLength(3);
    expect(pal[0]).toBe("#dc2828"); // 채도 점수로 빨강이 흰색보다 앞
  });

  it("비슷한 색은 한 번만, 투명한 곳은 무시한다", () => {
    const data = pixels(
      [
        [200, 30, 30],
        [205, 35, 35],
        [0, 200, 0, 0], // 투명
      ],
      [100, 100, 500],
    );
    expect(extractPalette(data, 5)).toHaveLength(1);
  });

  it("빈 사진이면 빈 목록", () => {
    expect(extractPalette(new Uint8ClampedArray(0))).toEqual([]);
  });
});
