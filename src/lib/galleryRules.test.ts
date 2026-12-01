import { describe, expect, it } from "vitest";
import { RateLimiter, cleanText, detectImageType, fitSize, isStatus, validateSubmission } from "./galleryRules";

const ok = { nickname: "키키", book: "밝은 밤", caption: "", consent: true };

describe("갤러리 규칙", () => {
  it("파일 앞부분으로 그림 종류를 알아낸다", () => {
    expect(detectImageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(detectImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("image/png");
    const webp = new Uint8Array([..."RIFF"].map((c) => c.charCodeAt(0)).concat([0, 0, 0, 0], [..."WEBP"].map((c) => c.charCodeAt(0))));
    expect(detectImageType(webp)).toBe("image/webp");
    // 이름만 .png 인 글자 파일은 통과하지 못한다
    expect(detectImageType(new TextEncoder().encode("<script>alert(1)</script>"))).toBeNull();
  });

  it("글을 정리하고 길이를 자른다", () => {
    expect(cleanText("  키\n키  ", 20)).toBe("키 키");
    expect(cleanText("가".repeat(30), 20)).toHaveLength(20);
    expect(cleanText(undefined, 20)).toBe("");
    expect(cleanText("a\u200bb", 20)).toBe("a b");
  });

  it("빠진 것을 알려 준다", () => {
    expect(validateSubmission(ok, { bytes: 1000, type: "image/jpeg" })).toEqual([]);
    // 별명은 비워도 됩니다 (익명의 패독모)
    expect(validateSubmission({ ...ok, nickname: "" }, { bytes: 1000, type: "image/jpeg" })).toEqual([]);
    expect(validateSubmission({ ...ok, consent: false }, { bytes: 1000, type: "image/jpeg" })).toHaveLength(1);
    expect(validateSubmission(ok, { bytes: 10 * 1024 * 1024, type: "image/jpeg" })).toHaveLength(1);
    expect(validateSubmission(ok, { bytes: 1000, type: null })).toHaveLength(1);
  });

  it("긴 변 기준으로 줄이고, 작은 사진은 키우지 않는다", () => {
    expect(fitSize(4000, 3000, 1600)).toEqual({ w: 1600, h: 1200 });
    expect(fitSize(800, 600, 1600)).toEqual({ w: 800, h: 600 });
    expect(fitSize(0, 10)).toEqual({ w: 0, h: 0 });
  });

  it("짧은 시간에 너무 많이 올리면 막는다", () => {
    const rl = new RateLimiter(2, 1000);
    expect(rl.allow("a", 0)).toBe(true);
    expect(rl.allow("a", 10)).toBe(true);
    expect(rl.allow("a", 20)).toBe(false);
    expect(rl.allow("b", 20)).toBe(true); // 다른 사람은 따로
    expect(rl.allow("a", 1500)).toBe(true); // 시간이 지나면 다시
  });

  it("상태 값 확인", () => {
    expect(isStatus("approved")).toBe(true);
    expect(isStatus("deleted")).toBe(false);
  });
});
