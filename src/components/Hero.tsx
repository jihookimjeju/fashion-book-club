"use client";

import Character from "@/components/Character";
import Lettering from "@/components/Lettering";
import { useLookCycle } from "@/hooks/useLookCycle";
import { BRAND, COPY } from "@/lib/brand";
import { LOOKS } from "@/lib/wardrobe";

/** 첫 화면: 큰 구호 + 저절로 옷을 갈아입는 캐릭터 */
export default function Hero() {
  const { index, choose } = useLookCycle(LOOKS.length);
  const look = LOOKS[index];

  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink bg-lime">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div>
          {/* 활동지에 쓰는 실제 손글씨 */}
          <Lettering word="club" height="clamp(48px, 9vw, 84px)" className="mb-4 block" />
          <p className="mb-4 inline-block rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold">
            {BRAND.tagline} · {BRAND.rule}
          </p>
          <h1 className="font-display text-5xl leading-[1.1] sm:text-6xl md:text-7xl">
            독서도 패션이다.
            <br />
            패션도 독서다.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed">{BRAND.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#wardrobe" className="rounded-full bg-ink px-5 py-3 font-bold text-lime hover:opacity-90">
              {COPY.heroCta} →
            </a>
            <a href="#log" className="rounded-full border-2 border-ink bg-white px-5 py-3 font-bold hover:bg-paper">
              활동 기록 보기
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center">
          {/* 말풍선: 지금 입은 코디 이름 */}
          <div className="relative mb-2 rounded-[var(--radius)] border-2 border-ink bg-white px-4 py-2 text-center" aria-live="polite">
            <p className="font-display text-xl">{look.title}</p>
            <p className="text-sm">{look.book}</p>
            <span className="absolute -bottom-[10px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white" />
          </div>
          <Character outfit={look.outfit} className="w-[min(78vw,340px)]" />
          <div className="mt-2 flex gap-2" role="tablist" aria-label="코디 고르기">
            {LOOKS.map((l, i) => (
              <button
                key={l.id}
                role="tab"
                aria-selected={i === index}
                aria-label={l.title}
                onClick={() => choose(i)}
                className={`h-3 w-3 rounded-full border-2 border-ink ${i === index ? "bg-ink" : "bg-white"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
