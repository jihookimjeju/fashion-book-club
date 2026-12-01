"use client";

/* eslint-disable @next/next/no-img-element */
import { useGallery, useMyUploads } from "@/hooks/useGallery";

const STATUS_LABEL = { pending: "확인 중", approved: "공개됨", hidden: "숨겨짐" } as const;

/** 갤러리: 이 사이트에서 사람들이 직접 올린 패션독서 사진 */
export default function Gallery() {
  const { items, status, reload } = useGallery();
  const mine = useMyUploads();

  return (
    <section id="gallery" className="books-bg border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="sketch bg-white p-6 md:p-8">
          <span className="badge text-sm">GALLERY</span>
          <h2 className="mt-3 font-display text-4xl">우리들의 패션독서</h2>
          <p className="mt-2 text-ink/80">
            ‘나도 패션독서 해보기’에서 만든 인증 카드와 티셔츠 시안을 저장하면 여기에 바로 모여요.
          </p>
          <a href="#try" className="mt-5 inline-block rounded-full bg-ink px-5 py-3 font-bold text-yellow hover:opacity-90">
            나도 만들어서 저장하기 →
          </a>

          {mine.list.length > 0 && (
            <div className="mt-6 border-t-2 border-dashed border-ink/30 pt-4">
              <p className="text-sm font-bold">내가 올린 사진 (이 기기)</p>
              <ul className="mt-2 flex flex-wrap gap-3">
                {mine.list.map((m) => (
                  <li key={m.id} className="flex items-center gap-2 rounded-xl border-2 border-ink bg-paper p-2 text-sm">
                    <img src={`${m.item!.imageUrl}?t=${m.token}`} alt="" className="h-12 w-10 rounded object-cover" />
                    <span className="rounded-full bg-yellow px-2 py-0.5 text-xs font-bold">{STATUS_LABEL[m.item!.status]}</span>
                    <button type="button" onClick={() => void mine.remove(m.id)} className="text-xs underline">
                      지우기
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 공개된 사진 */}
        <div className="mt-6">
          {status === "loading" && <p className="sketch bg-white/80 p-8 text-center">갤러리를 불러오는 중이에요…</p>}
          {status === "error" && (
            <div className="sketch bg-white p-8 text-center">
              <p>갤러리를 불러오지 못했어요.</p>
              <button type="button" onClick={() => void reload()} className="mt-3 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold">
                다시 불러오기
              </button>
            </div>
          )}
          {status === "ready" && items.length === 0 && (
            <div className="sketch bg-white p-10 text-center">
              <p className="font-display text-3xl">첫 번째 주인공이 되어 주세요!</p>
              <p className="mt-2 text-sm text-ink/70">아직 저장된 패션독서가 없어요. ‘나도 패션독서 해보기’에서 만들어 저장해 보세요.</p>
            </div>
          )}
          {status === "ready" && items.length > 0 && (
            <ul className="columns-2 gap-4 md:columns-3 lg:columns-4">
              {items.map((it) => (
                <li key={it.id} className="sketch mb-4 break-inside-avoid overflow-hidden bg-white">
                  <img src={it.imageUrl} alt={`${it.nickname} 님의 패션독서`} loading="lazy" className="w-full" />
                  <div className="p-3">
                    <p className="font-display text-xl">{it.nickname}</p>
                    {it.book && <p className="text-sm">『{it.book}』</p>}
                    {it.caption && <p className="mt-1 text-sm text-ink/70">{it.caption}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
