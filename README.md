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

`src/components/TryIt.tsx` — 내 책 사진으로 활동을 직접 해 봅니다.

1. **사진찍기**: 휴대폰은 카메라가 바로 열립니다. 표지 대표 색 5개를 뽑아요 (`lib/palette.ts`).
2. **책 읽기**: 책 제목, 읽기 타이머, 오늘의 한 문장.
3. **패션 입기**: 표지 색으로 옷을 칠하고 아이템을 골라 입힙니다. 오늘 입은 내 옷을 찍으면 그 무늬를 상의 · 하의에 입힐 수도 있어요 (`lib/fabric.ts`).
4. **패션 그리기**: 노트의 ‘오늘의 패션을 그려주세요’처럼 캐릭터 위에 손가락 · 마우스로 직접 그립니다 (`lib/drawing.ts`, `components/try/StepDraw.tsx`). 그린 선은 곱하기로 겹쳐 원본 선이 비쳐 보이고, 인증 카드 · 티셔츠 시안 · 갤러리에도 그대로 들어갑니다.
5. **뽐내기**: 인증 카드(1080×1350 PNG)를 만들어 저장 · 공유합니다 (`lib/cardCanvas.ts`).

책 사진 · 옷 사진 · 글은 기기 안에서만 다룹니다. 서버로 가는 것은 **갤러리에 저장**을 누른 완성 카드 한 장뿐입니다.

## 배포

- 사이트: https://fashion-book-club.vercel.app (Vercel 프로젝트 `fashion-book-club`, GitHub `master` 에 푸시하면 자동 배포)
- 데이터베이스: Vercel Storage 에서 만든 Supabase `fashion-bookclub` (무료 플랜, 미국 동부). 연결 키(`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` 등)는 Vercel 이 환경변수로 자동으로 넣어 줍니다.
- 표 · 사진 폴더는 `docs/supabase.sql` 을 Supabase SQL Editor 에서 한 번 실행해 만들었습니다.
- 연결 확인: https://fashion-book-club.vercel.app/api/status (`storage: "supabase"`, `table: "ok"`, `bucket: "ok"` 이면 정상)
- 운영진 화면 `/admin` 을 쓰려면 Vercel 환경변수에 `ADMIN_TOKEN`(12자 이상)을 직접 넣어 주세요.

## 갤러리 (이 사이트에 바로 저장)

‘나도 패션독서 해보기 → 뽐내기’에서 만든 인증 카드 · 티셔츠 시안을 **갤러리에 저장**하면 바로 공개됩니다.
별명은 선택(비우면 ‘익명의 패독모’), 공개 동의는 필수. 사진은 올리기 전에 줄이고 위치 정보를 지웁니다.

- 저장소: `.env.local` 에 Supabase 값이 있으면 Supabase, 없으면 내 컴퓨터의 `.data/` (시험용)
- Supabase 준비: 새 프로젝트를 만들고 SQL Editor 에서 `docs/supabase.sql` 실행 → `.env.example` 을 보고 `.env.local` 에 값 넣기
- 운영진 화면: `/admin` 에서 `ADMIN_TOKEN` 으로 들어가 사진 숨기기 · 다시 공개 · 지우기
- 서버 주소: `GET/POST /api/gallery`, `GET/DELETE /api/gallery/:id`(올린 사람), `GET /api/gallery/image/:id`, `/api/admin/gallery`(운영진)
- 배포 서버(Vercel 등)에서는 `.data/` 가 지워지므로 **꼭 Supabase 를 연결**하세요.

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
