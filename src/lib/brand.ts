// 서비스 이름과 화면 문구는 이 파일 한 곳에 둡니다.
// 문구를 바꿀 때 화면 파일을 뒤지지 않아도 되게 하려는 것입니다.

export const BRAND = {
  name: "패션독서모임",
  short: "패독모",
  slogan: "독서도 패션이다. 패션도 독서다.",
  tagline: "겉멋 가득한 독서모임",
  intro:
    "새해마다 책을 읽기로 결심하지만 혼자서는 어려운 우리. 보여주기식 독서라는 '패션독서'를 살짝 비틀어, 패션으로라도 책과 친해지기로 했어요.",
  rule: "한 페이지만 읽어도 OK",
} as const;

export const LINKS = {
  instagram: "https://www.instagram.com/fashion_bookclub/",
  // 분점 모집 신청서 (인스타그램 프로필 링크와 같은 주소)
  apply: "https://naver.me/GkIoO4fj",
} as const;

// 첫 화면 띠 배너에 보여 줄 모집 소식.
// 마감일이 지나면 배너가 저절로 사라집니다 (lib/notice.ts).
export const NOTICE = {
  text: "패션독서모임 분점 모집 중! 우리 동네 패독모의 모임장 · 모임원이 되어 보세요",
  until: "2026-12-09",
  cta: "신청하기",
} as const;

// 패션독서노트 (보내 주신 표지 · 내지 PDF 기준)
// shopUrl 에 구매 페이지 주소를 넣으면 '구매하러 가기' 버튼이 그 주소로 바뀝니다.
// 비워 두면 인스타그램 DM 으로 구매 문의를 받는다고 안내합니다.
export const NOTE = {
  name: "패션독서노트",
  // 구매처: 카페덕자 (오프라인). 온라인 주소가 생기면 shopUrl 에 넣어 주세요.
  shopPlace: "카페덕자",
  // 카페덕자 인스타그램 주소 (예: https://www.instagram.com/아이디/). 비워 두면 링크를 숨깁니다.
  shopInstagram: "https://www.instagram.com/cafe_deokja/",
  shopUrl: "",
  intro: "책과 관련된 옷, 평소에 입지 못했던 옷을 입고 나가 한 장, 한 줄만 읽어도 돼요. 그리고 이 노트에 기록해 보세요.",
  pages: [
    { src: "/note/page-intro.jpg", title: "들어가기 전", body: "패션독서란? 어떻게 쓰면 좋을까요?" },
    { src: "/note/page-example.jpg", title: "오늘의 패션 그리기", body: "활동지 친구에게 오늘 입은 옷과 패션책을 그려 넣어요." },
    { src: "/note/page-record.jpg", title: "기록 페이지", body: "날짜 · 패션책 · 오늘 내 패션의 포인트 · 이 책에 대해서 · 메모" },
    { src: "/note/page-mission.jpg", title: "MISSION", body: "책 사이에 식물 꽂기, 패션독서템 그리기, 표지 예쁜 책 그리기" },
    { src: "/note/page-shelf.jpg", title: "나의 책꽂이", body: "이제까지 만난 패션책들을 책꽂이에 꽂아 봐요." },
    { src: "/note/page-books.jpg", title: "노란 쉼표 페이지", body: "웃는 책들이 가득한 노란 페이지" },
  ],
} as const;

export const ACTIVITIES = [
  {
    key: "read",
    emoji: "📖",
    title: "책 읽기",
    body: "한 달에 한 번 모여 읽은 책을 소개하고, 책에서 떠오른 질문을 나눠요. 한 장만 읽어 와도 괜찮아요.",
  },
  {
    key: "show",
    emoji: "✨",
    title: "뽐내기",
    body: "책과 어울리는 옷, 평소에 입지 못했던 옷을 입고 와서 오늘의 패션과 책을 종이에 그려 넣어요.",
  },
  {
    key: "photo",
    emoji: "📸",
    title: "사진찍기",
    body: "책 읽는 내 모습을 찍어 인증해요. 보여주기식이면 어때요, 보여주다 보면 진짜 읽게 되니까요.",
  },
  {
    key: "dress",
    emoji: "👕",
    title: "옷 바꿔 입기",
    body: "책 속 장면, 표지 색, 주인공의 옷차림. 책에서 고른 패션 아이템으로 오늘의 나를 갈아입혀요.",
  },
] as const;

export const STEPS = [
  { title: "책 한 권 고르기", body: "읽던 책, 읽고 싶은 책, 한 장만 읽은 책 모두 좋아요." },
  { title: "책과 어울리는 옷 입기", body: "표지 색, 주인공, 계절감… 무엇이든 핑계가 돼요." },
  { title: "그리고 소개하기", body: "오늘의 패션과 책을 종이에 그리고, 한 명씩 돌아가며 이야기해요." },
  { title: "질문 나누기", body: "책에서 떠오른 질문으로 서로의 생각을 들어요." },
] as const;

export const COPY = {
  heroCta: "옷장 열어 보기",
  wardrobeTitle: "오늘은 무슨 책을 입을까?",
  wardrobeBody: "책에서 고른 아이템으로 패독모 친구를 갈아입혀 보세요.",
  shuffle: "아무거나 입혀 보기",
  undress: "다 벗기",
  activityTitle: "패독모는 이렇게 놀아요",
  howTitle: "모임은 이렇게 흘러가요",
  logTitle: "활동 기록",
  logBody: "인스타그램에 올린 모임 이야기를 모았어요.",
  embedLoading: "인스타그램 게시물을 불러오는 중이에요…",
  embedFallback: "게시물을 불러오지 못했어요. 인스타그램에서 보기",
  footer: "책을 읽는 척이 바꿀 우리의 일상을 기대하며.",
} as const;
