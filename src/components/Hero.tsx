"use client";

/* eslint-disable @next/next/no-img-element */
import Character from "@/components/Character";
import Doodles from "@/components/Doodles";
import { useLookCycle } from "@/hooks/useLookCycle";
import { BRAND, COPY } from "@/lib/brand";
import { LOOKS } from "@/lib/wardrobe";

/** 첫 화면: 노트 표지의 손글씨 구호 + 저절로 옷을 갈아입는 캐릭터 */
export default function Hero() {
  const { index, choose } = useLookCycle(LOOKS.length);
  const look = LOOKS[index];

  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div>
          <p className="badge text-sm">FASHION BOOK CLUB</p>
          {/* 패션독서노트 표지에 쓴 손글씨 그대로 */}
          <h1 className="mt-5">
            <span className="sr-only">{BRAND.slogan}</span>
            <img src="/lettering/slogan1.png" alt="" className="block h-auto w-[min(88%,460px)]" />
            <img src="/lettering/slogan2.png" alt="" className="mt-2 block h-auto w-[min(78%,410px)]" />
          </h1>
          <p className="mt-6 inline-block border-b-2 border-yellow pb-1 text-sm font-bold">
            {BRAND.tagline} · {BRAND.rule}
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed">{BRAND.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#try" className="rounded-full bg-ink px-5 py-3 font-bold text-yellow hover:opacity-90">
              나도 패션독서 해보기 →
            </a>
            <a href="#wardrobe" className="rounded-full border-2 border-ink bg-white px-5 py-3 font-bold hover:bg-yellow">
              {COPY.heroCta}
            </a>
          </div>
        </div>

        <div className="relative flex flex-col items-center py-4">
          <Doodles />
          {/* 말풍선: 지금 입은 코디 이름 */}
          <div className="sketch relative z-10 mb-2 bg-white px-4 py-2 text-center" aria-live="polite">
            <p className="font-display text-xl">{look.title}</p>
            <p className="text-sm">{look.book}</p>
          </div>
          <Character outfit={look.outfit} className="w-[min(70vw,320px)]" />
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
