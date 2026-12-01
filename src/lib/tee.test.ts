import { describe, expect, it } from "vitest";
import { TEE_COLORS, TEE_SIZE, teeFileName, teeGlyphs } from "./tee";

describe("티셔츠 시안", () => {
  it("실제 티셔츠처럼 Fashion BOOK CLUB. 글자를 모두 놓는다", () => {
    expect(teeGlyphs().map((g) => g.ch).join("")).toBe("FashionBOOKCLUB.");
  });

  it("글자는 모두 티셔츠 그림 안에 있다", () => {
    for (const g of teeGlyphs()) {
      expect(g.x).toBeGreaterThan(220);
      expect(g.x).toBeLessThan(860);
      expect(g.y).toBeGreaterThan(240);
      expect(g.y).toBeLessThan(TEE_SIZE);
    }
  });

  it("BOOK 은 세로로 한 줄", () => {
    const book = teeGlyphs().slice(7, 11);
    expect(new Set(book.map((g) => g.x)).size).toBe(1);
    expect(book.map((g) => g.y)).toEqual([...book.map((g) => g.y)].sort((a, b) => a - b));
  });

  it("첫 색은 실제 티셔츠의 노랑", () => {
    expect(TEE_COLORS[0].hex).toBe("#f7c948");
  });

  it("파일 이름", () => {
    expect(teeFileName(new Date(2026, 11, 1))).toBe("패독모-티셔츠-20261201.png");
  });
});
