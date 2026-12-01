import Lettering from "@/components/Lettering";
import { BRAND, COPY, LINKS } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-yellow">
            <Lettering word="club" height={44} />
          </span>
          <p className="mt-2 text-sm text-paper/80">{COPY.footer}</p>
          <p className="mt-1 text-sm text-paper/80">
            연락처 · 인스타그램 DM{" "}
            <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="font-bold text-yellow underline">
              @fashion_bookclub
            </a>
          </p>
          <p className="sr-only">{BRAND.name}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm font-bold">
          <a href={LINKS.apply} target="_blank" rel="noreferrer" className="rounded-full bg-yellow px-4 py-2 text-ink">
            모임 신청하기
          </a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="rounded-full border-2 border-paper px-4 py-2">
            인스타그램
          </a>
        </div>
      </div>
    </footer>
  );
}
