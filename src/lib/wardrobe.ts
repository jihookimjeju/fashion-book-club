// 옷장: 입힐 수 있는 아이템과 '책 무드' 코디, 그리고 갈아입히는 계산.
// 그림을 그리는 코드는 components/clothes.tsx 에 있고,
// 여기서는 "무엇을 입었는가"만 다룹니다.

export const SLOTS = ["hat", "face", "neck", "top", "bottom", "shoes"] as const;
export type Slot = (typeof SLOTS)[number];

export const SLOT_LABEL: Record<Slot, string> = {
  hat: "모자",
  face: "얼굴",
  neck: "목",
  top: "상의",
  bottom: "하의",
  shoes: "신발",
};

export type Item = {
  id: string;
  slot: Slot;
  name: string;
  /** 이 아이템이 어떤 책·장면에서 왔는지 한 줄 */
  why: string;
};

// why 에는 실제 책이나 패독모가 실제로 한 활동만 적습니다. (지어낸 책 X)
// 책 내용에 나오지 않는 것은 "~처럼", "~ 무드"로 분위기만 빌려 왔다고 밝힙니다.
export const ITEMS: Item[] = [
  { id: "cap", slot: "hat", name: "빨간 모자", why: "『호밀밭의 파수꾼』(J.D. 샐린저) 홀든의 빨간 사냥 모자처럼" },
  { id: "beanie", slot: "hat", name: "방울 비니", why: "패독모 〈패션 대혼돈의 가을〉 모임에 실제로 등장한 비니" },
  { id: "beret", slot: "hat", name: "베레모", why: "『달과 6펜스』(서머싯 몸) 화가 스트릭랜드 무드" },

  { id: "glasses", slot: "face", name: "동그란 안경", why: "『해리 포터와 마법사의 돌』(J.K. 롤링) 해리의 동그란 안경" },
  { id: "sunglasses", slot: "face", name: "선글라스", why: "〈패션 대혼돈의 가을〉 모임의 가죽자켓 + 선글라스 조합" },

  { id: "scarf", slot: "neck", name: "목도리", why: "『어린 왕자』(생텍쥐페리) 바람에 날리는 어린 왕자의 목도리" },

  { id: "tee", slot: "top", name: "패독모 반팔 티", why: "실제 패션독서모임 티셔츠 — 노란 바탕에 Fashion BOOK CLUB. (북마켓 럭키드로우 상품)" },
  { id: "stripe", slot: "top", name: "줄무늬 티", why: "모임에서 읽은 『해변의 스토브』, 제목처럼 바닷가 무드" },
  { id: "knit", slot: "top", name: "남색 니트", why: "모임에서 읽은 『밝은 밤』(최은영), 밤하늘 같은 남색" },
  { id: "jacket", slot: "top", name: "가죽 자켓", why: "〈패션 대혼돈의 가을〉 모임에서 입은 가죽자켓" },

  { id: "jeans", slot: "bottom", name: "청바지", why: "탑동광장 〈패거리〉에 입고 간 편한 바지" },
  { id: "shorts", slot: "bottom", name: "반바지", why: "『톰 소여의 모험』(마크 트웨인) 여름날 모험 무드" },
  { id: "slacks", slot: "bottom", name: "체크 슬랙스", why: "『셜록 홈즈의 모험』(아서 코난 도일) 탐정의 체크 무늬 무드" },

  { id: "sneakers", slot: "shoes", name: "운동화", why: "독서 플래시몹 〈패거리〉 하러 탑동광장까지" },
  { id: "boots", slot: "shoes", name: "부츠", why: "비를 뚫고 간 제주독서대전 북마켓" },
];

export type Outfit = Record<Slot, string | null>;

/** 칸마다 덮어쓸 옷 색 (예: 책 표지에서 뽑은 색). 비워 두면 아이템 기본 색. */
export type TintSlot = "hat" | "neck" | "top" | "bottom" | "shoes";
export type Tint = Partial<Record<TintSlot, string>>;
export const TINT_SLOTS: TintSlot[] = ["top", "bottom", "hat", "neck", "shoes"];

/** 표지 색 목록을 칸마다 하나씩 나눠 줍니다. 색이 모자라면 처음부터 다시 돌려 씁니다. */
export function tintFromPalette(palette: readonly string[]): Tint {
  if (!palette.length) return {};
  const tint: Tint = {};
  TINT_SLOTS.forEach((slot, i) => (tint[slot] = palette[i % palette.length]));
  return tint;
}

export const EMPTY_OUTFIT: Outfit = {
  hat: null,
  face: null,
  neck: null,
  top: null,
  bottom: null,
  shoes: null,
};

export type Look = { id: string; title: string; book: string; outfit: Outfit };

// 첫 화면에서 캐릭터가 차례로 갈아입는 코디. 모두 실제 책 · 실제 모임에서 왔어요.
export const LOOKS: Look[] = [
  {
    id: "basic",
    title: "『호밀밭의 파수꾼』 무드",
    book: "빨간 모자에 패독모 티",
    outfit: { hat: "cap", face: null, neck: null, top: "tee", bottom: "jeans", shoes: "sneakers" },
  },
  {
    id: "chaos",
    title: "패션 대혼돈의 가을",
    book: "11월 모임 실제 코디 · 반팔에 목도리",
    outfit: { hat: null, face: "sunglasses", neck: "scarf", top: "tee", bottom: "shorts", shoes: "boots" },
  },
  {
    id: "night",
    title: "『밝은 밤』 무드",
    book: "모임에서 읽은 최은영 소설 · 남색 니트",
    outfit: { hat: "beret", face: "glasses", neck: null, top: "knit", bottom: "slacks", shoes: "boots" },
  },
  {
    id: "sea",
    title: "『해변의 스토브』 무드",
    book: "모임에서 읽은 책 · 줄무늬 티와 비니",
    outfit: { hat: "beanie", face: null, neck: null, top: "stripe", bottom: "jeans", shoes: "sneakers" },
  },
  {
    id: "prince",
    title: "『어린 왕자』 무드",
    book: "바람에 날리는 목도리",
    outfit: { hat: null, face: null, neck: "scarf", top: "knit", bottom: "slacks", shoes: "boots" },
  },
  {
    id: "detective",
    title: "『셜록 홈즈의 모험』 무드",
    book: "자켓에 체크 슬랙스",
    outfit: { hat: null, face: "sunglasses", neck: null, top: "jacket", bottom: "slacks", shoes: "boots" },
  },
];

export function itemsFor(slot: Slot): Item[] {
  return ITEMS.filter((it) => it.slot === slot);
}

export function findItem(id: string | null): Item | undefined {
  return id ? ITEMS.find((it) => it.id === id) : undefined;
}

/** 아이템을 입힙니다. 이미 입고 있던 아이템을 다시 고르면 벗깁니다. */
export function toggleItem(outfit: Outfit, itemId: string): Outfit {
  const item = findItem(itemId);
  if (!item) return outfit;
  const wearing = outfit[item.slot] === itemId;
  return { ...outfit, [item.slot]: wearing ? null : itemId };
}

/** 다음 코디 번호 (마지막 다음은 처음으로) */
export function nextLookIndex(index: number, count = LOOKS.length): number {
  if (count <= 0) return 0;
  return (((index + 1) % count) + count) % count;
}

/** 칸마다 아이템 하나를 고르거나 비워 둡니다. rng 를 받아 테스트에서 고정할 수 있어요. */
export function randomOutfit(rng: () => number = Math.random): Outfit {
  const out = { ...EMPTY_OUTFIT };
  for (const slot of SLOTS) {
    const choices = itemsFor(slot);
    // 상의·하의는 늘 입히고, 나머지는 '없음'도 후보에 넣습니다.
    const allowEmpty = slot !== "top" && slot !== "bottom";
    const n = choices.length + (allowEmpty ? 1 : 0);
    const pick = Math.min(Math.floor(rng() * n), n - 1);
    out[slot] = pick < choices.length ? choices[pick].id : null;
  }
  return out;
}

/** 입은 옷 이름을 한 줄로: "빨간 야구모자 · 패독모 반팔 티" */
export function describeOutfit(outfit: Outfit): string {
  const names = SLOTS.map((s) => findItem(outfit[s])?.name).filter(Boolean);
  return names.length ? names.join(" · ") : "아무것도 안 입었어요";
}
