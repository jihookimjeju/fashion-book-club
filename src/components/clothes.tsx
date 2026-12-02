// 옷 그림. 좌표는 캐릭터 원본 그림(1414 × 2000) 기준입니다.
//
// 두 겹으로 나눠 그립니다.
// 1) FitLayer  — 상의·하의·신발. 넉넉하게 칠한 뒤 몸 테두리 모양으로 잘라 내고(mask),
//                '곱하기(multiply)'로 겹쳐서 원본의 검은 선이 그대로 보이게 합니다.
// 2) OverLayer — 모자·안경·목도리. 몸 밖으로 나가도 되는 것들이라 자르지 않고 위에 얹습니다.

import { shade, textOn } from "@/lib/palette";
import type { Outfit, Tint } from "@/lib/wardrobe";

export const ART_W = 1414;
export const ART_H = 2000;

const INK = "#1d1d1d";
// 옷 테두리 선 (색칠한 모양에 쓰는 것)
const outline = { stroke: INK, strokeWidth: 9, strokeLinecap: "round", strokeLinejoin: "round" } as const;
// 선만 긋는 것
const line = { ...outline, fill: "none" } as const;

// 책을 든 왼손(그림에서 왼쪽)과 팔뚝. 반팔일 때는 팔뚝까지, 긴팔일 때는 손만 비워 둡니다.
// 손목(703,970 → 752,1036) 위쪽 손가락 테두리만 따라 그렸어요. 넓게 잡으면 팔·가슴까지 하얗게 비어 보입니다.
const HAND_PTS = "L725,925 L750,930 L760,945 L800,935 L822,960 L816,1005 L790,1018 L752,1036";
const HAND_L = `M703,970 ${HAND_PTS} Z`;
// 팔뚝: 위쪽 선(548,992 → 703,970)과 아래쪽 선(752,1036 → 550,1142) 사이
const FOREARM_L = `M425,992 L548,992 L556,1030 L580,1048 L610,1042 L650,1020 L703,970 ${HAND_PTS} L700,1062 L650,1083 L600,1112 L550,1142 L470,1135 L425,1100 Z`;

// 상의 몸판: 목둘레(곡선)부터 넉넉하게. 바깥은 몸 테두리에서 잘립니다.
const NECK = "M632,774 Q700,818 764,760";
const TEE = `${NECK} L1090,735 L1090,962 L898,962 L910,1268 L548,1268 L548,992 L370,992 L370,735 Z`;
const LONG = (hem: number) => `${NECK} L1090,735 L1090,1248 L912,1248 L912,${hem} L370,${hem} L370,735 Z`;

// 하의: 허리(1250)부터 길이만 다르게. 오른손 자리(912~1090, ~1345)는 비웁니다.
const PANTS = (hem: number) => `M370,1250 L912,1250 L912,1345 L1090,1345 L1090,${hem} L370,${hem} Z`;

function Top({ id, ids, color }: { id: string | null; ids: Ids; color?: string }) {
  switch (id) {
    case "tee": {
      // 실제 패션독서모임 티셔츠: 노란 바탕에 손글씨 "Fashion BOOK CLUB."
      const base = color ?? "#f7c948";
      // 사진 옷감(url(...))을 입힌 경우엔 글씨를 검정으로
      const ink = base.startsWith("#") && textOn(base) === "#ffffff" ? "#fff4ec" : "#1d1d1d";
      // textLength 로 글씨 폭을 가슴 너비에 딱 맞춥니다. 글꼴이 달라져도 팔 · 옷 밖으로 나가지 않아요.
      const print = { fill: ink, fontSize: 36, fontWeight: 700, lengthAdjust: "spacingAndGlyphs" as const, style: { fontFamily: "var(--font-display), cursive" } };
      return (
        <g mask={`url(#${ids.noForearm})`}>
          <path d={TEE} fill={base} />
          <path d={NECK} {...line} />
          <path d="M425,992 L548,992" {...line} />
          <path d="M890,962 L1010,955" {...line} />
          <path d="M548,1268 L915,1268" {...line} />
          {/* 팔뚝 아래 가슴판(대략 x 590~880) 안에서만 보이게 잘라 둡니다 */}
          <g clipPath={`url(#${ids.chest})`}>
            <text x="610" y="1180" textLength={150} transform="rotate(-4 610 1180)" {...print}>
              Fashion
            </text>
            <text x="630" y="1236" textLength={220} transform="rotate(-4 630 1236)" {...print}>
              BOOK CLUB.
            </text>
          </g>
        </g>
      );
    }
    case "stripe":
      return (
        <g mask={`url(#${ids.noHand})`}>
          <path d={LONG(1285)} fill={isPattern(color) ? color : `url(#${ids.stripe})`} />
          <path d={NECK} {...line} />
          <path d="M703,970 L752,1036" {...line} />
          <path d="M905,1248 L1008,1242" {...line} />
          <path d="M548,1285 L915,1285" {...line} />
        </g>
      );
    case "knit":
      return (
        <g mask={`url(#${ids.noHand})`}>
          <path d={LONG(1290)} fill={color ?? "#6f86d6"} />
          <path d={NECK} {...line} />
          <path d="M640,800 Q700,840 760,790" {...line} strokeWidth={6} />
          <path d="M703,970 L752,1036" {...line} />
          <path d="M905,1248 L1008,1242" {...line} />
          <path d="M905,1215 L1008,1210" {...line} strokeWidth={5} />
          <path d="M548,1255 L915,1255" {...line} strokeWidth={5} />
          <path d="M548,1290 L915,1290" {...line} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${565 + i * 25},1262 L${565 + i * 25},1284`} {...line} strokeWidth={4} />
          ))}
        </g>
      );
    case "jacket":
      return (
        <g mask={`url(#${ids.noHand})`}>
          <path d={LONG(1315)} fill={color ?? "#a0715a"} />
          {/* 안에 받쳐 입은 흰 티 */}
          <path d="M700,1080 L770,1060 L780,1315 L705,1315 Z" fill="#ffffff" />
          <path d="M700,1080 L705,1315 M770,1060 L780,1315" {...line} />
          <path d="M632,774 L600,880 L660,930 M764,760 L840,860" {...line} />
          <path d="M703,970 L752,1036" {...line} />
          <path d="M905,1248 L1008,1242" {...line} />
          <path d="M548,1315 L915,1315" {...line} />
          <circle cx="850" cy="1150" r="9" fill={INK} />
          <circle cx="850" cy="1230" r="9" fill={INK} />
        </g>
      );
    default:
      return null;
  }
}

function Bottom({ id, ids, color }: { id: string | null; ids: Ids; color?: string }) {
  switch (id) {
    case "jeans":
      return (
        <g>
          <path d={PANTS(1645)} fill={color ?? "#8fb4e3"} />
          <path d="M548,1262 L915,1262" {...line} />
          <path d="M735,1268 L735,1322" {...line} />
          <path d="M600,1300 Q640,1340 690,1300 M790,1300 Q830,1340 880,1300" {...line} strokeWidth={5} strokeDasharray="10 12" />
          <path d="M540,1645 L935,1645" {...line} />
          <path d="M540,1615 L935,1615" {...line} strokeWidth={4} strokeDasharray="10 12" />
        </g>
      );
    case "shorts":
      return (
        <g>
          <path d={PANTS(1480)} fill={color ?? "#e6cf93"} />
          <path d="M548,1262 L915,1262" {...line} />
          <path d="M735,1268 L735,1322" {...line} />
          <path d="M540,1480 L935,1480" {...line} />
        </g>
      );
    case "slacks":
      return (
        <g>
          <path d={PANTS(1645)} fill={isPattern(color) ? color : `url(#${ids.check})`} />
          <path d="M548,1262 L915,1262" {...line} />
          <path d="M735,1268 L735,1322" {...line} />
          <path d="M628,1370 L630,1638 M832,1370 L830,1638" {...line} strokeWidth={5} />
          <path d="M540,1645 L935,1645" {...line} />
        </g>
      );
    default:
      return null;
  }
}

function Shoes({ id, color }: { id: string | null; color?: string }) {
  switch (id) {
    case "sneakers":
      return (
        <g>
          <path d="M370,1655 L1090,1655 L1090,2000 L370,2000 Z" fill="#f1efe9" />
          <path d="M370,1728 L1090,1728 L1090,2000 L370,2000 Z" fill={color ?? "#ff8a65"} />
          <path d="M480,1728 L1000,1728" {...line} />
          <path d="M585,1680 L640,1688 M585,1704 L640,1710 M830,1684 L885,1690 M830,1706 L885,1712" {...line} strokeWidth={6} />
        </g>
      );
    case "boots":
      return (
        <g>
          <path d="M370,1560 L1090,1560 L1090,2000 L370,2000 Z" fill={color ?? "#b07a52"} />
          <path d="M540,1560 L935,1560" {...line} />
          <path d="M480,1738 L1000,1738" {...line} strokeWidth={6} />
        </g>
      );
    default:
      return null;
  }
}

type Ids = { noForearm: string; noHand: string; stripe: string; check: string; wobble: string; chest: string; fabTop: string; fabBottom: string };

/** 사진으로 찍은 내 옷감 (data URL). 있으면 색 대신 이 사진을 옷에 입힙니다. */
export type Fabric = { top?: string; bottom?: string };

const isPattern = (fill?: string) => Boolean(fill && fill.startsWith("url("));

export function makeIds(prefix: string): Ids {
  const p = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return {
    noForearm: `${p}-noForearm`,
    noHand: `${p}-noHand`,
    stripe: `${p}-stripe`,
    check: `${p}-check`,
    wobble: `${p}-wobble`,
    chest: `${p}-chest`,
    fabTop: `${p}-fabTop`,
    fabBottom: `${p}-fabBottom`,
  };
}

/** 몸에 맞춰 잘라 낼 옷 (상의·하의·신발). 그리는 순서: 신발 → 하의 → 상의 */
export function FitLayer({ outfit, ids, tint = {}, fabric = {} }: { outfit: Outfit; ids: Ids; tint?: Tint; fabric?: Fabric }) {
  const check = tint.bottom && !isPattern(tint.bottom) ? tint.bottom : "#cfc6b8";
  // 옷감 사진이 있으면 색보다 먼저 씁니다.
  const top = fabric.top ? `url(#${ids.fabTop})` : tint.top;
  const bottom = fabric.bottom ? `url(#${ids.fabBottom})` : tint.bottom;
  return (
    <>
      <defs>
        <mask id={ids.noForearm} maskUnits="userSpaceOnUse" x="0" y="0" width={ART_W} height={ART_H}>
          <rect width={ART_W} height={ART_H} fill="white" />
          <path d={FOREARM_L} fill="black" />
        </mask>
        <mask id={ids.noHand} maskUnits="userSpaceOnUse" x="0" y="0" width={ART_W} height={ART_H}>
          <rect width={ART_W} height={ART_H} fill="white" />
          <path d={HAND_L} fill="black" />
        </mask>
        {/* 티셔츠 글씨가 보일 가슴판 (팔뚝 아래, 몸통 안) */}
        <clipPath id={ids.chest}>
          <path d="M585,1125 L890,1050 L900,1262 L585,1262 Z" />
        </clipPath>
        {/* 내 옷감 사진: 옷 전체를 덮도록 한 장을 크게 깝니다 */}
        {fabric.top && (
          <pattern id={ids.fabTop} patternUnits="userSpaceOnUse" x="370" y="735" width="720" height="580">
            <image href={fabric.top} x="0" y="0" width="720" height="580" preserveAspectRatio="xMidYMid slice" />
          </pattern>
        )}
        {fabric.bottom && (
          <pattern id={ids.fabBottom} patternUnits="userSpaceOnUse" x="370" y="1250" width="720" height="420">
            <image href={fabric.bottom} x="0" y="0" width="720" height="420" preserveAspectRatio="xMidYMid slice" />
          </pattern>
        )}
        <pattern id={ids.stripe} width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#f7f3ea" />
          <rect y="44" width="80" height="26" fill={tint.top && !isPattern(tint.top) ? tint.top : "#5b74c9"} />
        </pattern>
        <pattern id={ids.check} width="90" height="90" patternUnits="userSpaceOnUse">
          <rect width="90" height="90" fill={check} />
          <rect x="0" y="38" width="90" height="12" fill={shade(check, -0.18)} />
          <rect x="38" y="0" width="12" height="90" fill={shade(check, -0.18)} />
        </pattern>
      </defs>
      <Shoes id={outfit.shoes} color={tint.shoes} />
      <Bottom id={outfit.bottom} ids={ids} color={bottom} />
      <Top id={outfit.top} ids={ids} color={top} />
    </>
  );
}

function Hat({ id, color }: { id: string | null; color?: string }) {
  switch (id) {
    case "cap":
      return (
        <g>
          <path d="M438,428 C425,165 945,145 930,418 Q690,392 438,428 Z" fill={color ?? "#ff5a3c"} {...outline} />
          <path d="M684,190 Q650,300 660,405 M684,190 Q760,300 800,400" {...line} strokeWidth={6} />
          <circle cx="684" cy="186" r="18" fill={color ?? "#ff5a3c"} {...outline} strokeWidth={6} />
          <path d="M425,440 Q690,382 935,420 Q1005,432 992,468 Q700,428 438,478 Z" fill={shade(color ?? "#ff5a3c", -0.15)} {...outline} />
        </g>
      );
    case "beanie":
      return (
        <g>
          <path d="M440,420 C428,175 940,155 925,408 Z" fill={color ?? "#82c785"} {...outline} />
          <path d="M425,412 Q690,375 945,398 L948,468 Q690,442 425,484 Z" fill={shade(color ?? "#82c785", -0.2)} {...outline} />
          {Array.from({ length: 12 }, (_, i) => {
            const x = 465 + i * 40;
            return <path key={i} d={`M${x},${410 - i * 1.5} L${x},${470 - i * 3}`} {...line} strokeWidth={5} />;
          })}
          <circle cx="684" cy="180" r="50" fill="#f6f0e3" {...outline} />
        </g>
      );
    case "beret":
      return (
        <g>
          <path d="M392,345 C410,225 950,195 995,318 C1008,368 900,388 700,392 C520,395 385,388 392,345 Z" fill={color ?? "#3c3f63"} {...outline} />
          <path d="M700,215 L712,180" {...line} strokeWidth={12} />
        </g>
      );
    default:
      return null;
  }
}

function Face({ id }: { id: string | null }) {
  switch (id) {
    case "glasses":
      return (
        <g>
          <circle cx="578" cy="522" r="62" fill="rgba(255,255,255,0.12)" {...outline} />
          <circle cx="765" cy="507" r="62" fill="rgba(255,255,255,0.12)" {...outline} />
          <path d="M640,515 Q672,494 704,508 M516,516 L446,502 M827,500 L922,482" {...line} />
        </g>
      );
    case "sunglasses":
      return (
        <g>
          <path d="M498,490 Q578,470 650,492 Q660,560 585,578 Q505,575 498,490 Z" fill={INK} {...outline} />
          <path d="M690,478 Q768,458 842,476 Q850,545 775,563 Q698,560 690,478 Z" fill={INK} {...outline} />
          <path d="M650,495 Q670,480 690,482 M498,494 L446,486 M842,478 L922,466" {...line} />
          <path d="M530,505 L560,500 M722,492 L752,487" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

function Neck({ id, color = "#f2c14e" }: { id: string | null; color?: string }) {
  if (id !== "scarf") return null;
  return (
    <g>
      <path d="M598,808 L646,812 L612,1004 L556,990 Z" fill={color} {...outline} />
      <path d="M590,744 Q700,778 818,728 L830,800 Q700,848 584,816 Z" fill={color} {...outline} />
      <path d="M612,760 L606,812 M660,770 L656,826 M720,770 L720,826 M780,752 L786,812" stroke={shade(color, -0.25)} strokeWidth={10} />
      <path d="M560,992 L552,1030 M584,998 L578,1036 M606,1004 L602,1040" {...line} strokeWidth={6} />
    </g>
  );
}

/** 몸 밖으로 나가도 되는 소품 (모자·안경·목도리) */
export function OverLayer({ outfit, ids, tint = {} }: { outfit: Outfit; ids: Ids; tint?: Tint }) {
  return (
    <>
      <defs>
        {/* 손그림처럼 선이 살짝 떨리게 */}
        <filter id={ids.wobble}>
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </defs>
      <g filter={`url(#${ids.wobble})`}>
        <Neck id={outfit.neck} color={tint.neck} />
        <Face id={outfit.face} />
        <Hat id={outfit.hat} color={tint.hat} />
      </g>
    </>
  );
}
