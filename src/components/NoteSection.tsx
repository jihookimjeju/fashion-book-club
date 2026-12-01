"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { LINKS, NOTE } from "@/lib/brand";

/** 패션독서노트: 생김새(표지 · 속지)와 구매처 */
export default function NoteSection() {
  const [pick, setPick] = useState(0);
  const page = NOTE.pages[pick];
  const hasShop = NOTE.shopUrl.length > 0;

  return (
    <section id="note" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,400px)_1fr]">
          {/* 표지 */}
          <div className="mx-auto w-[min(80vw,360px)]">
            <img src="/note/cover.jpg" alt="패션독서노트 표지 — FASHION BOOK NOTE" className="sketch w-full -rotate-2 bg-white shadow-[6px_8px_0_var(--ink)]" />
          </div>

          <div>
            <span className="badge text-sm">{NOTE.name}</span>
            <img src="/lettering/booknote.png" alt="FASHION BOOK NOTE" className="mt-4 block h-auto w-[min(90%,420px)]" />
            <p className="mt-5 max-w-lg leading-relaxed">{NOTE.intro}</p>
            <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
              {NOTE.pages.slice(0, 5).map((p) => (
                <li key={p.title} className="flex gap-2">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-yellow ring-2 ring-ink" />
                  <span>
                    <b>{p.title}</b> — {p.body}
                  </span>
                </li>
              ))}
            </ul>
            {/* 구매처: 노트 뒤표지의 책 친구가 옆에서 안내해요 (표지에 겹치지 않게 따로 세웠어요) */}
            <div className="mt-6 flex items-end gap-2">
              <img src="/note/mascot.jpg" alt="" aria-hidden className="w-20 shrink-0 mix-blend-multiply sm:w-24" />
            <div className="sketch mb-2 inline-flex flex-wrap items-center gap-3 bg-yellow px-5 py-3">
              <span className="badge text-xs">구매처</span>
              <span className="font-display text-2xl">{NOTE.shopPlace}</span>
              <span className="text-sm">에서 만나 볼 수 있어요</span>
              {NOTE.shopInstagram && (
                <a href={NOTE.shopInstagram} target="_blank" rel="noreferrer" className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold hover:bg-paper">
                  카페덕자 인스타그램 →
                </a>
              )}
            </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={hasShop ? NOTE.shopUrl : LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-ink px-6 py-3 font-bold text-yellow hover:opacity-90"
              >
                {hasShop ? "온라인으로 구매하기 →" : "구매 · 재고 문의는 인스타그램 DM →"}
              </a>
            </div>
          </div>
        </div>

        {/* 속지 둘러보기 */}
        <div className="mt-16">
          <h3 className="font-display text-3xl">속지 들여다보기</h3>
          <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,320px)_1fr]">
            <figure className="mx-auto w-[min(80vw,320px)]">
              <img src={page.src} alt={`패션독서노트 속지 — ${page.title}`} className="sketch w-full bg-white" />
              <figcaption className="mt-2 text-center text-sm">
                <b>{page.title}</b> · {page.body}
              </figcaption>
            </figure>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6">
              {NOTE.pages.map((p, i) => (
                <li key={p.src}>
                  <button
                    type="button"
                    onClick={() => setPick(i)}
                    aria-pressed={pick === i}
                    aria-label={`${p.title} 크게 보기`}
                    className={`block w-full overflow-hidden rounded-xl border-2 bg-white transition ${
                      pick === i ? "border-ink ring-4 ring-yellow" : "border-ink/30 hover:border-ink"
                    }`}
                  >
                    <img src={p.src} alt="" className="aspect-[640/885] w-full object-cover" loading="lazy" />
                  </button>
                  <p className="mt-1 text-center text-xs">{p.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
