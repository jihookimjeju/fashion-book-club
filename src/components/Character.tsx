"use client";

import { useId } from "react";
import { ART_H, ART_W, FitLayer, OverLayer, makeIds, type Fabric } from "@/components/clothes";
import { useBodyMask } from "@/hooks/useBodyMask";
import { strokePath, type Stroke } from "@/lib/drawing";
import type { Outfit, Tint } from "@/lib/wardrobe";

// 활동지 원본 캐릭터 그림. 바꾸고 싶으면 이 파일을 같은 이름으로 덮어쓰면 됩니다.
export const CHARACTER_SRC = "/character/base.png";
// 손에 든 책 한가운데 (원본 좌표). 책에는 옷 색이 묻지 않게 빼 줍니다.
export const BOOK_CENTER: Array<[number, number]> = [[780, 880]];

type Props = {
  outfit: Outfit;
  tint?: Tint;
  /** 직접 그린 선 (원본 좌표) */
  strokes?: Stroke[];
  /** 사진으로 찍은 내 옷감 */
  fabric?: Fabric;
  className?: string;
  /** 인증 카드를 만들 때 이 안의 그림(svg)을 그대로 옮겨 그립니다. */
  rootRef?: React.Ref<HTMLDivElement>;
};

/**
 * 원본 손그림 위에 옷을 겹쳐 그립니다.
 * 주의: 이 요소나 부모에 transform · opacity 를 주면 '곱하기' 합성이 끊겨
 * 흰 배경이 네모로 보일 수 있어요.
 */
export default function Character({ outfit, tint, strokes = [], fabric, className = "", rootRef }: Props) {
  const ids = makeIds(useId());
  const mask = useBodyMask(CHARACTER_SRC, BOOK_CENTER);
  const outfitKey = [...Object.values(outfit), ...Object.values(tint ?? {})].join("-");

  if (mask.status === "error") {
    return (
      <div
        className={`flex items-center justify-center rounded-[var(--radius)] border-2 border-dashed border-ink/40 bg-paper p-6 text-center text-sm ${className}`}
        style={{ aspectRatio: `${ART_W} / ${ART_H}` }}
      >
        캐릭터 그림을 불러오지 못했어요.
        <br />
        public/character/base.png 파일이 있는지 확인해 주세요.
      </div>
    );
  }

  const maskStyle =
    mask.status === "ready"
      ? {
          maskImage: `url(${mask.url})`,
          WebkitMaskImage: `url(${mask.url})`,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }
      : undefined;

  return (
    <div ref={rootRef} className={`relative ${className}`} style={{ aspectRatio: `${ART_W} / ${ART_H}` }}>
      {/* 몸 안쪽만 하얗게: 배경색 위에서도 캐릭터가 종이인형처럼 보이게 */}
      {maskStyle && <div className="absolute inset-0 bg-white" style={maskStyle} />}

      {/* 원본 그림. multiply 라서 흰 배경은 사라지고 검은 선만 남습니다. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CHARACTER_SRC}
        alt="패션독서모임 캐릭터"
        className="absolute inset-0 h-full w-full select-none"
        style={{ mixBlendMode: "multiply" }}
        draggable={false}
      />

      {maskStyle && (
        <svg
          key={`fit-${outfitKey}`}
          viewBox={`0 0 ${ART_W} ${ART_H}`}
          preserveAspectRatio="none"
          data-layer="fit"
          className="dress-in absolute inset-0 h-full w-full"
          style={{ ...maskStyle, mixBlendMode: "multiply" }}
          aria-hidden
        >
          <FitLayer outfit={outfit} ids={ids} tint={tint} fabric={fabric} />
        </svg>
      )}

      {/* 직접 그린 선: 곱하기로 겹쳐 원본 선이 위로 비쳐 보여요 (색연필로 칠한 느낌) */}
      {strokes.length > 0 && (
        <svg
          data-layer="draw"
          viewBox={`0 0 ${ART_W} ${ART_H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          style={{ mixBlendMode: "multiply" }}
          aria-hidden
        >
          {strokes.map((s, i) => (
            <path key={i} d={strokePath(s.points)} stroke={s.color} strokeWidth={s.size} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          ))}
        </svg>
      )}

      <svg
        data-layer="over"
        key={`over-${outfitKey}`}
        viewBox={`0 0 ${ART_W} ${ART_H}`}
        preserveAspectRatio="none"
        className="dress-in absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        <OverLayer outfit={outfit} ids={ids} tint={tint} />
      </svg>

      {mask.status === "loading" && (
        <p className="absolute inset-x-0 bottom-2 text-center text-xs text-ink/60">옷장 여는 중…</p>
      )}
    </div>
  );
}
