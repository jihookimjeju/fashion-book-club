"use client";

import { useRef, useState } from "react";
import Character from "@/components/Character";
import StepDress from "@/components/try/StepDress";
import StepPhoto from "@/components/try/StepPhoto";
import StepRead from "@/components/try/StepRead";
import StepShow from "@/components/try/StepShow";
import TeeMockup from "@/components/try/TeeMockup";
import { useBookPhoto } from "@/hooks/useBookPhoto";
import { characterSnapshot, pageFonts, useCanvasExport } from "@/hooks/useCanvasExport";
import { useTimer } from "@/hooks/useTimer";
import { drawProofCard } from "@/lib/cardCanvas";
import { formatTimer, proofFileName } from "@/lib/proof";
import { teeFileName } from "@/lib/tee";
import { drawTeeMockup } from "@/lib/teeCanvas";
import { LOOKS, describeOutfit, tintFromPalette, toggleItem, type Outfit } from "@/lib/wardrobe";

// 활동 순서: 책을 찍고 → 읽고 → 입고 → 뽐내기
const STEPS = [
  { key: "photo", emoji: "📸", label: "사진찍기" },
  { key: "read", emoji: "📖", label: "책 읽기" },
  { key: "dress", emoji: "👕", label: "옷 바꿔 입기" },
  { key: "show", emoji: "✨", label: "뽐내기" },
] as const;

/** 나도 패션독서 해보기: 내 책 사진으로 네 가지 활동을 직접 */
export default function TryIt() {
  const [step, setStep] = useState(0);
  const book = useBookPhoto();
  const timer = useTimer();
  const card = useCanvasExport(proofFileName(), "#패션독서모임 #패션독서 @fashion_bookclub");
  const tee = useCanvasExport(teeFileName(), "내 패독모 티셔츠 #패션독서모임 @fashion_bookclub");
  const [title, setTitle] = useState("");
  const [sentence, setSentence] = useState("");
  const [outfit, setOutfit] = useState<Outfit>(LOOKS[0].outfit);
  const [useCover, setUseCover] = useState(true);
  const characterRef = useRef<HTMLDivElement>(null);

  const palette = book.photo?.palette ?? [];
  const tint = useCover ? tintFromPalette(palette) : undefined;
  const go = (i: number) => setStep(Math.max(0, Math.min(STEPS.length - 1, i)));

  return (
    <section id="try" className="border-b-2 border-ink bg-blue text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <p className="inline-block rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">직접 해 보기</p>
        <h2 className="mt-3 font-display text-5xl">나도 패션독서 해보기</h2>
        <p className="mt-2 text-white/85">내 책 사진 한 장으로 책 읽기 · 뽐내기 · 사진찍기 · 옷 바꿔 입기를 지금 바로.</p>

        <ol className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist" aria-label="체험 단계">
          {STEPS.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                role="tab"
                aria-selected={step === i}
                onClick={() => go(i)}
                className={`flex w-full items-center gap-2 rounded-[var(--radius)] border-2 px-4 py-3 text-left font-bold ${
                  step === i ? "border-ink bg-lime text-ink" : "border-white/40 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-lime">{i + 1}</span>
                <span>
                  {s.emoji} {s.label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid items-start gap-5 md:grid-cols-[1.25fr_1fr]">
          <div className="rounded-[var(--radius)] border-2 border-ink bg-white p-5 text-ink md:p-7" role="tabpanel">
            {step === 0 && (
              <StepPhoto photo={book.photo} status={book.status} onChoose={book.choose} onClear={book.clear} onNext={() => go(1)} />
            )}
            {step === 1 && (
              <StepRead
                title={title}
                sentence={sentence}
                seconds={timer.seconds}
                running={timer.running}
                onTitle={setTitle}
                onSentence={setSentence}
                onToggle={timer.toggle}
                onReset={timer.reset}
                onNext={() => go(2)}
              />
            )}
            {step === 2 && (
              <StepDress
                outfit={outfit}
                palette={palette}
                useCover={useCover}
                onPick={(id) => setOutfit((o) => toggleItem(o, id))}
                onLook={setOutfit}
                onUseCover={setUseCover}
                onNext={() => go(3)}
              />
            )}
            {step === 3 && (
              <StepShow
                status={card.status}
                url={card.url}
                fileName={card.fileName}
                onShare={card.share}
                onMake={() =>
                  card.make(async () =>
                    drawProofCard({
                      character: await characterSnapshot(characterRef.current!),
                      photo: book.photo?.img ?? null,
                      title,
                      sentence,
                      seconds: timer.seconds,
                      outfitText: describeOutfit(outfit),
                      palette,
                      fonts: pageFonts(),
                    }),
                  )
                }
              />
            )}
            {step === 3 && (
              <TeeMockup
                palette={palette}
                status={tee.status}
                url={tee.url}
                fileName={tee.fileName}
                onShare={tee.share}
                onMake={(shirt) =>
                  tee.make(async () =>
                    drawTeeMockup({
                      character: await characterSnapshot(characterRef.current!),
                      photo: book.photo?.img ?? null,
                      shirt,
                      fonts: pageFonts(),
                    }),
                  )
                }
              />
            )}
          </div>

          {/* 오른쪽: 지금까지 만든 '오늘의 나' 미리보기 */}
          <aside className="rounded-[var(--radius)] border-2 border-ink bg-lime p-4 text-ink" aria-label="미리보기">
            <div className="grid grid-cols-2 items-end gap-3">
              <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-paper">
                {book.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={book.photo.url} alt="내 책 사진" className="h-full w-full object-cover" />
                ) : (
                  <span className="p-3 text-center text-sm text-ink/60">내 책 사진이 여기에</span>
                )}
              </div>
              <Character outfit={outfit} tint={tint} rootRef={characterRef} className="w-full" />
            </div>
            <div className="mt-3 rounded-2xl border-2 border-ink bg-white p-3">
              <p className="font-display text-2xl">『{title.trim() || "오늘 읽은 책"}』</p>
              <p className="mt-1 line-clamp-2 text-sm">{sentence.trim() ? `“${sentence.trim()}”` : "오늘의 한 문장을 적어 보세요."}</p>
              <p className="mt-2 text-xs font-bold">
                ⏱ {formatTimer(timer.seconds)} · {describeOutfit(outfit)}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
