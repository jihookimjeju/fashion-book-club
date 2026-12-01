import { describe, expect, it } from "vitest";
import {
  EMPTY_OUTFIT,
  ITEMS,
  LOOKS,
  SLOTS,
  describeOutfit,
  itemsFor,
  nextLookIndex,
  randomOutfit,
  tintFromPalette,
  toggleItem,
} from "./wardrobe";

describe("옷장", () => {
  it("아이템 id 는 겹치지 않는다", () => {
    const ids = ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("모든 칸에 아이템이 하나 이상 있다", () => {
    for (const slot of SLOTS) expect(itemsFor(slot).length).toBeGreaterThan(0);
  });

  it("코디에 쓴 아이템은 모두 옷장에 있고 칸도 맞다", () => {
    for (const look of LOOKS) {
      for (const slot of SLOTS) {
        const id = look.outfit[slot];
        if (id) expect(ITEMS.find((i) => i.id === id)?.slot).toBe(slot);
      }
    }
  });

  it("아이템을 고르면 입고, 다시 고르면 벗는다", () => {
    const on = toggleItem(EMPTY_OUTFIT, "cap");
    expect(on.hat).toBe("cap");
    expect(toggleItem(on, "cap").hat).toBeNull();
  });

  it("같은 칸의 다른 아이템을 고르면 바꿔 입는다", () => {
    const on = toggleItem(toggleItem(EMPTY_OUTFIT, "cap"), "beret");
    expect(on.hat).toBe("beret");
  });

  it("없는 아이템은 무시하고, 원래 옷은 바꾸지 않는다", () => {
    expect(toggleItem(EMPTY_OUTFIT, "nope")).toBe(EMPTY_OUTFIT);
    toggleItem(EMPTY_OUTFIT, "cap");
    expect(EMPTY_OUTFIT.hat).toBeNull();
  });

  it("코디 번호는 끝에서 처음으로 돈다", () => {
    expect(nextLookIndex(0, 3)).toBe(1);
    expect(nextLookIndex(2, 3)).toBe(0);
    expect(nextLookIndex(5, 0)).toBe(0);
  });

  it("아무거나 입히기: 상의 · 하의는 늘 입는다", () => {
    expect(randomOutfit(() => 0.999).top).not.toBeNull();
    expect(randomOutfit(() => 0.999).bottom).not.toBeNull();
    expect(randomOutfit(() => 0.999).hat).toBeNull(); // 마지막 후보는 '없음'
    expect(randomOutfit(() => 0).hat).toBe(itemsFor("hat")[0].id);
  });

  it("표지 색을 칸마다 나눠 주고, 모자라면 돌려 쓴다", () => {
    expect(tintFromPalette([])).toEqual({});
    expect(tintFromPalette(["#111111", "#222222"])).toEqual({
      top: "#111111",
      bottom: "#222222",
      hat: "#111111",
      neck: "#222222",
      shoes: "#111111",
    });
  });

  it("코디 설명에는 지어낸 책 대신 실제 책 · 실제 활동만 쓴다", () => {
    // 예전에 있던 가짜 표현이 다시 들어오지 않게
    for (const it of ITEMS) expect(it.why).not.toMatch(/필독서|소설 속 선원|눈 오는 골목/);
  });

  it("입은 옷을 한 줄로 설명한다", () => {
    expect(describeOutfit(EMPTY_OUTFIT)).toBe("아무것도 안 입었어요");
    expect(describeOutfit({ ...EMPTY_OUTFIT, hat: "cap", top: "tee" })).toBe("빨간 모자 · 패독모 반팔 티");
  });
});
