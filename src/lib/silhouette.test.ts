import { describe, expect, it } from "vitest";
import { bodyMask, floodFill, toWalls, type Grid } from "./silhouette";

// 문자열 그림으로 격자 만들기: '#' 은 선, '.' 은 빈칸
function grid(rows: string[]): Grid {
  const height = rows.length;
  const width = rows[0].length;
  const data = new Uint8Array(width * height);
  rows.forEach((r, y) => [...r].forEach((c, x) => (data[y * width + x] = c === "#" ? 1 : 0)));
  return { width, height, data };
}
function draw(g: Grid): string[] {
  const rows: string[] = [];
  for (let y = 0; y < g.height; y++) {
    let r = "";
    for (let x = 0; x < g.width; x++) r += g.data[y * g.width + x] ? "1" : "0";
    rows.push(r);
  }
  return rows;
}

describe("몸 모양 찾기", () => {
  it("검은 선과 투명한 곳을 구분한다", () => {
    // 검정 · 흰색 · 투명한 검정
    const rgba = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 0]);
    expect([...toWalls(rgba, 3, 1).data]).toEqual([1, 0, 0]);
  });

  it("선을 넘지 않고 칠한다", () => {
    const walls = grid(["....", ".##.", ".#..", "...."]);
    const filled = floodFill(walls, [[0, 0]]);
    expect(filled.data[5]).toBe(0); // 선 위
    expect(filled.data[10]).toBe(1); // 선 안쪽이지만 열려 있어서 닿음
  });

  it("닫힌 모양의 안쪽과 선이 몸이 되고, 바깥은 몸이 아니다", () => {
    const walls = grid([
      ".........",
      ".#######.",
      ".#.....#.",
      ".#.....#.",
      ".#.....#.",
      ".#######.",
      ".........",
    ]);
    const body = draw(bodyMask(walls, 0));
    expect(body[0]).toBe("000000000");
    expect(body[3]).toBe("011111110");
  });

  it("빼 달라고 한 닫힌 칸(책)은 몸에서 뺀다", () => {
    const walls = grid([
      "...........",
      ".#########.",
      ".#.......#.",
      ".#..###..#.",
      ".#..#.#..#.",
      ".#..###..#.",
      ".#.......#.",
      ".#########.",
      "...........",
    ]);
    const body = draw(bodyMask(walls, 0, [[5, 4]]));
    expect(body[4][5]).toBe("0"); // 책 안쪽
    expect(body[4][2]).toBe("1"); // 몸 안쪽
  });
});
