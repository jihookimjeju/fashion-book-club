import { describe, expect, it } from "vitest";
import { HIGHLIGHTS, POSTS, allTags, highlightUrl, filterByTag, formatDate, postUrl, sortByLatest } from "./posts";

describe("활동 기록", () => {
  it("게시물 주소를 만든다", () => {
    expect(postUrl({ id: "abc", kind: "p" })).toBe("https://www.instagram.com/p/abc/");
    expect(postUrl({ id: "xyz", kind: "reel" })).toBe("https://www.instagram.com/reel/xyz/");
  });

  it("최신 글이 먼저 오고, 원본 배열은 그대로다", () => {
    const first = POSTS[0];
    const sorted = sortByLatest([...POSTS].reverse());
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1].date >= sorted[i].date).toBe(true);
    }
    expect(POSTS[0]).toBe(first);
  });

  it("날짜를 읽기 쉽게 바꾼다", () => {
    expect(formatDate("2026-10-03")).toBe("2026. 10. 3.");
  });

  it("태그는 겹치지 않고, 태그로 거를 수 있다", () => {
    const tags = allTags(POSTS);
    expect(new Set(tags).size).toBe(tags.length);
    expect(filterByTag(POSTS, "패거리").every((p) => p.tags.includes("패거리"))).toBe(true);
    expect(filterByTag(POSTS, null)).toHaveLength(POSTS.length);
    expect(filterByTag(POSTS, "없는태그")).toHaveLength(0);
  });

  it("하이라이트 바로가기 주소를 만들고, 패션독서파티가 맨 앞이다", () => {
    expect(highlightUrl({ id: "1" })).toBe("https://www.instagram.com/stories/highlights/1/");
    expect(HIGHLIGHTS[0]).toMatchObject({ title: "패션독서파티", featured: true });
  });

  it("게시물 id 는 겹치지 않고 날짜 모양이 맞다", () => {
    expect(new Set(POSTS.map((p) => p.id)).size).toBe(POSTS.length);
    for (const p of POSTS) expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
