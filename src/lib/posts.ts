// 인스타그램 활동 기록.
// 사진은 인스타그램 공식 임베드로 보여 주고(내려받지 않음),
// 제목과 요약은 게시물 글을 읽고 짧게 정리한 것입니다.
// 새 게시물이 생기면 이 표에 한 줄 더하면 됩니다.

export type PostKind = "p" | "reel";

export type Post = {
  id: string; // 인스타그램 주소의 /p/ 또는 /reel/ 뒤에 오는 값
  kind: PostKind;
  date: string; // YYYY-MM-DD
  title: string;
  summary: string;
  tags: string[];
};

export const POSTS: Post[] = [
  {
    id: "DgXNcwbp2D7",
    kind: "reel",
    date: "2026-11-30",
    title: "패션독서모임 분점 모집",
    summary:
      "사 두고 안 입은 옷, 책장에만 꽂힌 책이 있다면! 우리 동네에서 새 패독모의 모임장이나 모임원이 되어 보세요. (12월 9일까지)",
    tags: ["모집"],
  },
  {
    id: "DgG3b73o-vV",
    kind: "p",
    date: "2026-11-23",
    title: "패션 대혼돈의 계절, 가을",
    summary:
      "반팔에 목도리, 가죽자켓에 선글라스, 비니까지. 계절을 알 수 없는 옷을 입고 모여 각자의 책과 패션을 소개하고, 나를 일으키는 문장에 대해 이야기했어요.",
    tags: ["정기모임", "옷 바꿔 입기"],
  },
  {
    id: "DfJYgbJz95Z",
    kind: "reel",
    date: "2026-10-30",
    title: "첫 패거리 — 길거리에서 책 읽기",
    summary:
      "탑동광장에 모여 한 시간 동안 다 같이 책을 읽은 독서 플래시몹. 엽서와 핫팩을 나누고 책 속 문장 뽑기도 했어요. 추워서 더 낭만 있던 밤.",
    tags: ["패거리", "사진찍기"],
  },
  {
    id: "De9rVQnE2tD",
    kind: "p",
    date: "2026-10-26",
    title: "제주독서대전 북마켓",
    summary:
      "직접 만든 책과 굿즈를 들고 우당도서관 북마켓에 참가했어요. 책 속 문장 럭키드로우를 돌리며 '그럼에도 불구하고 책을 읽는 이유'를 다시 느꼈어요.",
    tags: ["제주독서대전", "뽐내기"],
  },
  {
    id: "DeqJXJzzLV1",
    kind: "p",
    date: "2026-10-18",
    title: "독서 플래시몹 〈패거리〉 안내",
    summary:
      "패션독서거리, 줄여서 패거리. 읽고 싶은 책과 책에 어울리는 옷을 입고 광장에 모여 책 읽는 밤 풍경을 만들어요.",
    tags: ["패거리"],
  },
  {
    id: "DehCIxezqse",
    kind: "p",
    date: "2026-10-15",
    title: "골몰작업실에서 회의",
    summary:
      "북마켓에서 선보일 작업물을 처음으로 다 같이 펼쳐 본 날. 함께 만드니 더 귀엽고 매력적이었어요.",
    tags: ["준비"],
  },
  {
    id: "DeWkV0Ak2RZ",
    kind: "p",
    date: "2026-10-11",
    title: "9월의 패션독서",
    summary:
      "친구와 책을 옆에 두고 수다 떨기, 무지에서 1초 책 읽기, 책과 함께 피크닉. 일상 곳곳의 패션독서 인증 모음.",
    tags: ["사진찍기"],
  },
  {
    id: "DauFQNtk915",
    kind: "p",
    date: "2026-07-12",
    title: "오늘의 패션과 책 그리기",
    summary: "모임을 시작하면 종이에 오늘 입은 옷과 가져온 책을 그려 넣어요.",
    tags: ["활동지"],
  },
  {
    id: "Dat-TLRTHx6",
    kind: "p",
    date: "2026-07-12",
    title: "독서도 패션이다. 패션도 독서다.",
    summary:
      "혼자서는 어려운 독서를, 패션으로라도 가까이. 한 달에 한 번 책과 어울리는 옷을 입고 모여 이야기 나누는 모임의 시작.",
    tags: ["소개"],
  },
];

// 인스타그램 하이라이트(스토리 모음). 스토리는 사이트에 붙일 수 없어 바로가기로만 보여 줍니다.
// featured: 활동 기록 맨 앞에 크게 보여 줄 것
export type Highlight = { id: string; title: string; featured?: boolean };

export const HIGHLIGHTS: Highlight[] = [
  { id: "17901969150577646", title: "패션독서파티", featured: true },
  { id: "18098040155621308", title: "파티 준비중" },
  { id: "18097455017141148", title: "패거리" },
  { id: "18108308522166843", title: "제주독서대전" },
  { id: "18115276061272732", title: "패션독서노트" },
];

export function highlightUrl(h: Pick<Highlight, "id">): string {
  return `https://www.instagram.com/stories/highlights/${h.id}/`;
}

export function postUrl(post: Pick<Post, "id" | "kind">): string {
  return `https://www.instagram.com/${post.kind}/${post.id}/`;
}

/** 최신 글이 먼저 오도록 정렬한 새 배열 (원본은 그대로) */
export function sortByLatest(posts: readonly Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** "2026-10-30" → "2026. 10. 30." */
export function formatDate(date: string): string {
  const [y, m, d] = date.split("-");
  return `${y}. ${Number(m)}. ${Number(d)}.`;
}

/** 태그 목록 (중복 없이, 처음 나온 순서대로) */
export function allTags(posts: readonly Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.tags))];
}

export function filterByTag(posts: readonly Post[], tag: string | null): Post[] {
  return tag ? posts.filter((p) => p.tags.includes(tag)) : [...posts];
}
