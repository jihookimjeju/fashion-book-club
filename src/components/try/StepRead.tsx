"use client";

import { cheer, formatTimer } from "@/lib/proof";

type Props = {
  title: string;
  sentence: string;
  seconds: number;
  running: boolean;
  onTitle: (v: string) => void;
  onSentence: (v: string) => void;
  onToggle: () => void;
  onReset: () => void;
  onNext: () => void;
};

/** 2. 책 읽기: 제목 적고, 타이머 켜고 읽고, 마음에 든 한 문장 남기기 */
export default function StepRead(p: Props) {
  return (
    <div>
      <h3 className="font-display text-3xl">📖 딱 한 장만 읽어 볼까요?</h3>
      <p className="mt-2 text-sm text-ink/70">패독모 규칙: 한 페이지만 읽어도 OK.</p>

      <label className="mt-5 block text-sm font-bold">
        읽는 책 제목
        <input
          value={p.title}
          onChange={(e) => p.onTitle(e.target.value)}
          maxLength={40}
          placeholder="예) 밝은 밤"
          className="mt-1 w-full rounded-xl border-2 border-ink bg-white px-4 py-3 font-normal"
        />
      </label>

      {/* 참고 템플릿의 큰 숫자 카드처럼 */}
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="rounded-[var(--radius)] bg-blue p-5 text-white">
          <p className="text-sm text-white/80">읽은 시간</p>
          <p className="font-display text-6xl tabular-nums" aria-live="off">
            {formatTimer(p.seconds)}
          </p>
          <p className="mt-1 text-sm" aria-live="polite">
            {cheer(p.seconds)}
          </p>
        </div>
        <div className="flex gap-2 sm:flex-col">
          <button type="button" onClick={p.onToggle} className="flex-1 rounded-[var(--radius)] bg-lime px-5 py-3 font-bold text-ink">
            {p.running ? "⏸ 잠깐 멈춤" : p.seconds ? "▶ 이어 읽기" : "▶ 읽기 시작"}
          </button>
          <button type="button" onClick={p.onReset} className="flex-1 rounded-[var(--radius)] border-2 border-ink bg-white px-5 py-3 text-sm font-bold">
            처음부터
          </button>
        </div>
      </div>

      <label className="mt-5 block text-sm font-bold">
        오늘의 한 문장
        <textarea
          value={p.sentence}
          onChange={(e) => p.onSentence(e.target.value)}
          maxLength={120}
          rows={3}
          placeholder="책에서 마음에 든 문장, 또는 지금 든 생각을 적어 보세요."
          className="mt-1 w-full resize-none rounded-xl border-2 border-ink bg-white px-4 py-3 font-normal"
        />
        <span className="block text-right text-xs font-normal text-ink/50">{p.sentence.length} / 120</span>
      </label>

      <button type="button" onClick={p.onNext} className="mt-3 rounded-full bg-blue px-5 py-2 font-bold text-white">
        다음: 옷 바꿔 입기 →
      </button>
    </div>
  );
}
