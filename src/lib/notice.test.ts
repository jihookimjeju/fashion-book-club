import { describe, expect, it } from "vitest";
import { daysLeft, isNoticeOpen } from "./notice";

describe("모집 배너", () => {
  it("마감일 당일까지 열려 있다", () => {
    expect(isNoticeOpen("2026-12-09", new Date(2026, 11, 1))).toBe(true);
    expect(isNoticeOpen("2026-12-09", new Date(2026, 11, 9, 23, 0))).toBe(true);
    expect(isNoticeOpen("2026-12-09", new Date(2026, 11, 10, 0, 0))).toBe(false);
  });

  it("날짜 모양이 이상하면 닫는다", () => {
    expect(isNoticeOpen("언젠가", new Date(2026, 0, 1))).toBe(false);
  });

  it("남은 날을 센다", () => {
    expect(daysLeft("2026-12-09", new Date(2026, 11, 1, 15, 0))).toBe(8);
    expect(daysLeft("2026-12-09", new Date(2026, 11, 9))).toBe(0);
    expect(daysLeft("2026-12-09", new Date(2026, 11, 11))).toBe(-2);
  });
});
