"use client";

import { useState } from "react";
import Character from "@/components/Character";
import { COPY } from "@/lib/brand";
import {
  EMPTY_OUTFIT,
  LOOKS,
  SLOTS,
  SLOT_LABEL,
  describeOutfit,
  findItem,
  itemsFor,
  randomOutfit,
  toggleItem,
  type Outfit,
} from "@/lib/wardrobe";

/** 옷장: 아이템을 골라 캐릭터를 직접 갈아입힙니다. */
export default function Wardrobe() {
  const [outfit, setOutfit] = useState<Outfit>(LOOKS[0].outfit);
  const [last, setLast] = useState<string | null>(null);
  const lastItem = findItem(last);

  function pick(id: string) {
    setOutfit((o) => toggleItem(o, id));
    setLast(id);
  }

  return (
    <section id="wardrobe" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl">{COPY.wardrobeTitle}</h2>
        <p className="mt-2">{COPY.wardrobeBody}</p>

        {/* 휴대폰에서도 캐릭터(왼쪽) · 고르는 칸(오른쪽)을 나란히. 고르는 동안 캐릭터가 화면에 붙어 있어요. */}
        <div className="mt-8 grid grid-cols-[40%_1fr] items-start gap-3 md:grid-cols-[minmax(0,340px)_1fr] md:gap-8">
          <div className="sketch sticky top-16 flex flex-col items-center bg-white p-2 md:static md:p-4">
            <Character outfit={outfit} className="w-full max-w-[300px]" />
            <p className="mt-2 text-center text-[11px] font-bold leading-snug md:mt-3 md:text-sm" aria-live="polite">
              {describeOutfit(outfit)}
            </p>
            {lastItem && (
              <p className="mt-1 hidden text-center text-xs text-ink/70 md:block">
                “{lastItem.name}” — {lastItem.why}
              </p>
            )}
          </div>

          <div className="space-y-3 md:space-y-5">
            {SLOTS.map((slot) => (
              <fieldset key={slot}>
                <legend className="mb-1 text-sm font-bold md:mb-2 md:text-base">{SLOT_LABEL[slot]}</legend>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {itemsFor(slot).map((it) => {
                    const on = outfit[slot] === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        aria-pressed={on}
                        title={it.why}
                        onClick={() => pick(it.id)}
                        className={`rounded-full border-2 border-ink px-2.5 py-1 text-xs font-bold transition md:px-4 md:py-2 md:text-sm ${
                          on ? "bg-ink text-yellow" : "bg-white hover:bg-paper"
                        }`}
                      >
                        {it.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          {/* 아래 줄 전체: 아무거나 · 다 벗기 · 실제 책 코디 */}
          <div className="col-span-2 flex flex-wrap gap-2 border-t-2 border-ink/20 pt-5">
            <button type="button" onClick={() => setOutfit(randomOutfit())} className="rounded-full bg-ink px-5 py-3 font-bold text-yellow hover:opacity-90">
              🎲 {COPY.shuffle}
            </button>
            <button type="button" onClick={() => setOutfit(EMPTY_OUTFIT)} className="rounded-full border-2 border-ink bg-white px-5 py-3 font-bold hover:bg-paper">
              {COPY.undress}
            </button>
            {LOOKS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setOutfit(l.outfit)}
                className="rounded-full border-2 border-dashed border-ink px-4 py-2 text-sm font-bold hover:bg-white"
              >
                {l.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
