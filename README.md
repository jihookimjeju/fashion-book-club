# 패션독서모임 웹사이트

> 독서도 패션이다. 패션도 독서다. — 겉멋 가득한 독서모임

활동지 캐릭터가 '책 무드' 옷으로 갈아입는 소개 사이트입니다. (Next.js 15 · Tailwind)

## 실행

```powershell
npm install
npm run dev      # http://localhost:3000
```

확인: `npm test` · `npx tsc --noEmit` · `npm run lint` · `npm run build`

## 자주 고치는 곳

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 모임 이름 · 문구 · 신청 링크 · 모집 배너(마감일) | `src/lib/brand.ts` |
| 인스타그램 활동 기록 (새 게시물은 한 줄 추가) | `src/lib/posts.ts` |
| 옷장 아이템 · 첫 화면 코디 | `src/lib/wardrobe.ts` |
| 옷 그림 (SVG) | `src/components/clothes.tsx` |
| 색 · 모서리 | `src/app/globals.css` |
| 캐릭터 그림 | `public/character/base.png` |

## 캐릭터 옷 입히기는 이렇게 동작해요

1. `public/character/base.png` — 활동지 원본 손그림(몸만 그린 종이인형). **세로 1414 × 2000 비율**이어야 옷 위치가 맞습니다.
2. 브라우저가 그림에서 검은 선 바깥(배경)을 찾아 몸 모양을 계산합니다 (`src/lib/silhouette.ts`).
3. 상의 · 하의 · 신발은 넉넉하게 칠한 뒤 몸 모양으로 잘라 '곱하기'로 겹칩니다. 그래서 원본 선이 옷 위로 그대로 보여요.
4. 모자 · 안경 · 목도리는 몸 밖으로 나가도 되므로 그냥 위에 얹습니다.

새 옷을 더하려면 `wardrobe.ts` 의 `ITEMS` 에 한 줄 넣고, `clothes.tsx` 의 해당 칸(`Top`, `Bottom` …)에 그림을 더하면 됩니다.

## 나도 패션독서 해보기 (체험)

`src/components/TryIt.tsx` — 내 책 사진으로 네 가지 활동을 직접 해 봅니다.

1. **사진찍기**: 휴대폰은 카메라가 바로 열립니다. 표지 대표 색 5개를 뽑아요 (`lib/palette.ts`).
2. **책 읽기**: 책 제목, 읽기 타이머, 오늘의 한 문장.
3. **옷 바꿔 입기**: 표지 색으로 옷을 칠하고 아이템을 골라 입힙니다.
4. **뽐내기**: 인증 카드(1080×1350 PNG)를 만들어 저장 · 공유합니다 (`lib/cardCanvas.ts`).

사진과 글은 기기 안에서만 다루고 서버로 보내지 않습니다.

## 글꼴

| 자리 | 글꼴 | 출처 |
| --- | --- | --- |
| 로고 '패션독서모임' · '분점모집' | 활동지 **실제 손글씨 그림** (`public/lettering/*.png`, `components/Lettering.tsx`) | 패독모 |
| 제목 | **문래러** (상상토끼) | https://noonnu.cc/font_page/862 |
| 본문 | **Noto Sans KR** (읽기 편한 글꼴) | Google Fonts (`next/font`) |

- 문래러는 상업용 무료이고 웹사이트 · 임베딩에 쓸 수 있지만, **폰트 파일의 수정 · 복제 · 재배포는 금지**입니다. 그래서 파일을 저장소에 넣지 않고 눈누가 안내하는 CDN 주소로 불러옵니다 (`src/app/globals.css` 의 `@font-face`).
- 문래러는 같은 크기에서 작게 그려져 `size-adjust: 112%` 로 키웠습니다.
- 그리운 김탕체도 써 봤지만 본문 가독성이 떨어져서 뺐습니다.

## 인스타그램

사진은 내려받지 않고 인스타그램 **공식 임베드**로 보여 줍니다. 불러오지 못하면 '인스타그램에서 보기' 링크로 바뀝니다.
