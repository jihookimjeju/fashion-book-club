"use client";

import { useRef, useState } from "react";
import Character from "@/components/Character";
import { ART_H, ART_W, type Fabric } from "@/components/clothes";
import { ERASER, PEN_COLORS, PEN_SIZES, addPoint, hasDrawing, toArtPoint, undo, type Stroke } from "@/lib/drawing";
import type { Outfit, Tint } from "@/lib/wardrobe";

type Props = {
  outfit: Outfit;
  tint?: Tint;
  fabric?: Fabric;
  palette: string[];
  strokes: Stroke[];
  onStrokes: (s: Stroke[]) => void;
  onUndress: () => void;
  onNext: () => void;
};

/** 4. 패션 그리기: 패션독서노트의 '오늘의 패션을 그려주세요'처럼 캐릭터 위에 직접 그리기 */
export default function StepDraw({ outfit, tint, fabric, palette, strokes, onStrokes, onUndress, onNext }: Props) {
  const [color, setColor] = useState<string>(PEN_COLORS[0]);
  const [size, setSize] = useState<number>(PEN_SIZES[1].size);
  const [draft, setDraft] = useState<Stroke | null>(null);
  const surface = useRef<HTMLDivElement>(null);
  const colors = [...PEN_COLORS, ...palette.filter((c) => !(PEN_COLORS as readonly string[]).includes(c))];

  function point(e: React.PointerEvent) {
    return toArtPoint(e.clientX, e.clientY, surface.current!.getBoundingClientRect(), { w: ART_W, h: ART_H });
  }

  function down(e: React.PointerEvent) {
    e.preventDefault();
    surface.current?.setPointerCapture(e.pointerId);
    setDraft({ color, size, points: [point(e)] });
  }
  function move(e: React.PointerEvent) {
    if (!draft) return;
    const p = point(e);
    setDraft((d) => (d ? { ...d, points: addPoint(d.points, p) } : d));
  }
  function up() {
    if (draft) onStrokes([...strokes, draft]);
    setDraft(null);
  }

  return (
    <div>
      <h3 className="font-display text-3xl">🖍️ 오늘의 패션을 그려 주세요</h3>
      <p className="mt-2 text-sm text-ink/70">
        패션독서노트처럼 오늘 입은 옷, 책과 어울리는 소품을 캐릭터 위에 직접 그려요. 손가락이나 마우스로 그리면 돼요.
      </p>

      <div className="mt-5 grid items-start gap-5 sm:grid-cols-[minmax(0,260px)_1fr]">
        {/* 그리는 곳: 캐릭터 위에 투명한 판을 '옆에' 겹쳐 둡니다 (부모로 감싸면 곱하기 합성이 끊겨요) */}
        <div className="relative mx-auto w-full max-w-[260px] rounded-2xl border-2 border-ink bg-white">
          <Character outfit={outfit} tint={tint} fabric={fabric} strokes={draft ? [...strokes, draft] : strokes} className="w-full" />
          <div
            ref={surface}
            role="img"
            aria-label="캐릭터 위에 그리는 판"
            className="absolute inset-0 cursor-crosshair"
            style={{ touchAction: "none" }}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={() => draft && up()}
          />
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-bold">색</p>
            <div className="mt-1 flex flex-wrap gap-2" role="radiogroup" aria-label="펜 색">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={color === c}
                  aria-label={`색 ${c}`}
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 rounded-full border-2 border-ink ${color === c ? "ring-4 ring-ink ring-offset-2" : ""}`}
                  style={{ background: c }}
                />
              ))}
              <button
                type="button"
                role="radio"
                aria-checked={color === ERASER}
                onClick={() => setColor(ERASER)}
                className={`rounded-full border-2 border-ink bg-white px-3 text-sm font-bold ${color === ERASER ? "ring-4 ring-ink ring-offset-2" : ""}`}
              >
                지우개
              </button>
            </div>
            {palette.length > 0 && <p className="mt-1 text-xs text-ink/60">뒤쪽 색은 내 책 표지에서 뽑은 색이에요.</p>}
          </div>

          <div>
            <p className="text-sm font-bold">굵기</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {PEN_SIZES.map((p) => (
                <button
                  key={p.size}
                  type="button"
                  aria-pressed={size === p.size}
                  onClick={() => setSize(p.size)}
                  className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${size === p.size ? "bg-ink text-yellow" : "bg-white"}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onStrokes(undo(strokes))} disabled={!strokes.length} className="rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold disabled:opacity-40">
              ↶ 되돌리기
            </button>
            <button
              type="button"
              onClick={() => strokes.length && confirm("그린 걸 모두 지울까요?") && onStrokes([])}
              disabled={!strokes.length}
              className="rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold disabled:opacity-40"
            >
              모두 지우기
            </button>
            <button type="button" onClick={onUndress} className="rounded-full border-2 border-dashed border-ink bg-white px-4 py-2 text-sm font-bold">
              옷 벗기고 빈 몸에 그리기
            </button>
          </div>

          <button type="button" onClick={onNext} className="rounded-full bg-ink px-5 py-2 font-bold text-yellow">
            {hasDrawing(strokes) ? "다음: 뽐내기 →" : "그리지 않고 뽐내기로 →"}
          </button>
        </div>
      </div>
    </div>
  );
}
