import Lettering from "@/components/Lettering";
import { LINKS, NOTICE } from "@/lib/brand";

/** 연락처: 문의는 인스타그램 DM, 분점 모집은 신청서로 */
export default function Contact() {
  return (
    <section id="contact" className="border-t-2 border-ink bg-lime">
      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-14 md:grid-cols-2">
        <div className="rounded-[var(--radius)] border-2 border-ink bg-white p-6 md:p-8">
          <p className="text-sm font-bold text-ink/60">연락처</p>
          <h2 className="mt-1 font-display text-4xl">궁금한 건 DM 주세요</h2>
          <p className="mt-3 leading-relaxed">모임 참여, 협업, 공간 대관 제안 모두 인스타그램 DM 으로 받고 있어요.</p>
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-bold text-lime hover:opacity-90"
          >
            <span aria-hidden>📮</span> 인스타그램 @fashion_bookclub
          </a>
          <p className="mt-3 break-all text-sm text-ink/60">{LINKS.instagram}</p>
        </div>

        <div className="rounded-[var(--radius)] border-2 border-ink bg-blue p-6 text-white md:p-8">
          <p className="text-sm font-bold text-white/70">우리 동네에도 패독모를</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-lime">
            <Lettering word="club" height={40} />
            <Lettering word="branch" height={40} />
          </div>
          <p className="mt-4 leading-relaxed text-white/90">{NOTICE.text}. 마감 {NOTICE.until.replaceAll("-", ". ")}.</p>
          <a
            href={LINKS.apply}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block rounded-full bg-lime px-5 py-3 font-bold text-ink hover:opacity-90"
          >
            분점 신청서 쓰기 →
          </a>
        </div>
      </div>
    </section>
  );
}
