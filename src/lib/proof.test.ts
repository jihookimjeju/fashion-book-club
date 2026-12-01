import { describe, expect, it } from "vitest";
import { cheer, formatTimer, proofFileName, todayLabel, wrapText } from "./proof";

// 글자 하나 = 너비 1 로 재는 가짜 측정기
const measure = (s: string) => s.length;

describe("체험 계산", () => {
  it("타이머 표시", () => {
    expect(formatTimer(0)).toBe("00:00");
    expect(formatTimer(187)).toBe("03:07");
    expect(formatTimer(-5)).toBe("00:00");
  });

  it("조금만 읽어도 칭찬한다", () => {
    expect(cheer(0)).toContain("펼치기만");
    expect(cheer(30)).toContain("한 장만");
    expect(cheer(120)).not.toBe(cheer(30));
  });

  it("날짜와 파일 이름", () => {
    const d = new Date(2026, 11, 1);
    expect(todayLabel(d)).toBe("2026. 12. 1.");
    expect(proofFileName(d)).toBe("패션독서-20261201.png");
  });

  it("띄어쓰기 기준으로 줄을 나눈다", () => {
    expect(wrapText("독서도 패션이다 패션도 독서다", 9, measure)).toEqual(["독서도 패션이다", "패션도 독서다"]);
  });

  it("긴 단어는 글자 단위로 자른다", () => {
    expect(wrapText("가나다라마바사", 3, measure)).toEqual(["가나다", "라마바", "사"]);
  });

  it("줄바꿈은 지키고, 줄 수가 넘치면 … 로 줄인다", () => {
    expect(wrapText("하나\n둘", 10, measure)).toEqual(["하나", "둘"]);
    // 두 번째 줄 "다라" 에 "…" 를 붙여도 너비 3 안이라 그대로 둡니다.
    expect(wrapText("가나 다라 마바 사아", 3, measure, 2)).toEqual(["가나", "다라…"]);
    // 너비가 모자라면 글자를 줄여서라도 "…" 를 붙입니다.
    expect(wrapText("가나다 라마바 사아", 3, measure, 1)).toEqual(["가나…"]);
  });
});
