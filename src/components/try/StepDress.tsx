"use client";

import { LOOKS, SLOTS, SLOT_LABEL, itemsFor, type Outfit } from "@/lib/wardrobe";

type Props = {
  outfit: Outfit;
  palette: string[];
  useCover: boolean;
  onPick: (itemId: string) => void;
  onLook: (outfit: Outfit) => void;
  onUseCover: (v: boolean) => void;
  onNext: () => void;
};

/** 3. 옷 바꿔 입기: 표지 색으로 칠하고, 아이템을 골라 입히기 */
export default function StepDress(p: Props) {
  return (
    <div>
      <h3 className="font-display text-3xl">👕 책을 입어 볼 시간</h3>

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
