import { describe, expect, it } from "vitest";
import { FABRIC_ASPECT, centerCrop } from "./fabric";

describe("내 옷 사진 자르기", () => {
  it("세로 사진은 위아래를 잘라 가운데를 쓴다", () => {
    expect(centerCrop(1000, 2000, 2)).toEqual({ sx: 0, sy: 750, sw: 1000, sh: 500 });
  });

  it("가로로 긴 사진은 양옆을 잘라 가운데를 쓴다", () => {
    expect(centerCrop(3000, 1000, 1)).toEqual({ sx: 1000, sy: 0, sw: 1000, sh: 1000 });
  });

  it("잘라낸 비율은 옷 판 비율과 같다", () => {
    const c = centerCrop(1200, 1600, FABRIC_ASPECT.top);
    expect(c.sw / c.sh).toBeCloseTo(FABRIC_ASPECT.top, 1);
  });

  it("이상한 크기는 빈 영역", () => {
    expect(centerCrop(0, 100, 1)).toEqual({ sx: 0, sy: 0, sw: 0, sh: 0 });
  });
});
