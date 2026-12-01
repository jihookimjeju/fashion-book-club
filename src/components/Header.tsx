import Lettering from "@/components/Lettering";
import { LINKS } from "@/lib/brand";

const NAV = [
  { href: "#about", label: "소개" },
  { href: "#try", label: "체험" },
  { href: "#wardrobe", label: "옷장" },
  { href: "#note", label: "독서노트" },
  { href: "#gallery", label: "갤러리" },
  { href: "#log", label: "활동 기록" },
  { href: "#contact", label: "연락처" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a href="#top" className="text-ink" aria-label="패션독서모임 처음으로">
          <Lettering word="club" height={34} />
        </a>
        <nav className="flex items-center gap-1 text-sm font-bold">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="hidden rounded-full border-2 border-ink bg-white px-3 py-1 hover:bg-yellow md:inline-block"
            >
              {n.label}
            </a>
          ))}
          {/* 연락은 인스타그램 DM 으로 받습니다 */}
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-2 border-ink bg-ink px-3 py-1 text-yellow hover:bg-white hover:text-ink"
          >
            인스타그램 DM
          </a>
        </nav>
      </div>
    </header>
  );
}
