"use client";

import type { Fabric } from "@/components/clothes";
import { LOOKS, SLOTS, SLOT_LABEL, itemsFor, type Outfit } from "@/lib/wardrobe";

type Props = {
  outfit: Outfit;
  palette: string[];
  useCover: boolean;
  onPick: (itemId: string) => void;
  onLook: (outfit: Outfit) => void;
  onUseCover: (v: boolean) => void;
  /** 내 옷 사진 (상의 · 하의). null 이면 빼기 */
  fabric: Fabric;
  onFabric: (slot: "top" | "bottom", file: File | null) => void;
  onNext: () => void;
};

/** 3. 패션 입기: 표지 색으로 칠하고, 아이템을 골라 입히기 */
export default function StepDress(p: Props) {
  return (
    <div>
      <h3 className="font-display text-3xl">👕 책을 입어 볼 시간</h3>

      {/* 내 옷 찍어서 입히기: 옷감 사진을 그대로 캐릭터 옷에 */}
      <div className="mt-4 rounded-[var(--radius)] border-2 border-ink bg-yellow/40 p-4">
        <p className="font-bold">📷 오늘 입은 내 옷 찍어서 입히기</p>
        <p className="mt-1 text-xs text-ink/70">옷의 무늬 · 색이 화면 가득 보이게 가까이 찍어 주세요. 사진은 내 기기 안에서만 쓰여요.</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {(["top", "bottom"] as const).map((slot) => (
            <div key={slot} className="flex items-center gap-2">
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-ink bg-white text-[10px] text-ink/50"
                style={p.fabric[slot] ? { background: `url(${p.fabric[slot]}) center / cover` } : undefined}
              >
                {!p.fabric[slot] && (slot === "top" ? "상의" : "하의")}
              </span>
              <span className="flex flex-col gap-1">
                <label className="cursor-pointer rounded-full bg-ink px-3 py-1 text-center text-xs font-bold text-yellow">
                  {p.fabric[slot] ? "다시 찍기" : slot === "top" ? "상의 찍기" : "하의 찍기"}
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = "";
                      if (f) p.onFabric(slot, f);
                    }}
                  />
                </label>
                {p.fabric[slot] && (
                  <button type="button" onClick={() => p.onFabric(slot, null)} className="text-xs underline">
                    빼기
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-[var(--radius)] border-2 border-ink bg-paper p-4">
        <label className="flex items-center gap-3 font-bold">
          <input
            type="checkbox"
            checked={p.useCover && p.palette.length > 0}
            disabled={!p.palette.length}
            onChange={(e) => p.onUseCover(e.target.checked)}
            className="h-5 w-5 accent-[var(--ink)]"
          />
          표지 색으로 옷 칠하기
        </label>
        {p.palette.length ? (
          <div className="mt-2 flex gap-1.5">
            {p.palette.map((c) => (
              <span key={c} className="h-6 w-6 rounded-full border-2 border-ink" style={{ background: c }} />
            ))}
          </div>
        ) : (
          <p className="mt-1 text-sm text-ink/60">1단계에서 책 사진을 넣으면 쓸 수 있어요.</p>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {SLOTS.map((slot) => (
          <div key={slot} className="flex flex-wrap items-center gap-1.5">
            <span className="w-10 text-sm font-bold">{SLOT_LABEL[slot]}</span>
            {itemsFor(slot).map((it) => (
              <button
                key={it.id}
                type="button"
                aria-pressed={p.outfit[slot] === it.id}
                title={it.why}
                onClick={() => p.onPick(it.id)}
                className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${
                  p.outfit[slot] === it.id ? "bg-ink text-yellow" : "bg-white"
                }`}
              >
                {it.name}
              </button>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm font-bold">실제 책 코디 빌려 입기</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {LOOKS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => p.onLook(l.outfit)}
            className="rounded-full border-2 border-dashed border-ink bg-white px-3 py-1 text-sm font-bold"
          >
            {l.title}
          </button>
        ))}
      </div>

      <button type="button" onClick={p.onNext} className="mt-5 rounded-full bg-ink px-5 py-2 font-bold text-yellow">
        다음: 패션 그리기 →
      </button>
    </div>
  );
}
