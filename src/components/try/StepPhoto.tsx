"use client";

import type { BookPhoto } from "@/hooks/useBookPhoto";

type Props = {
  photo: BookPhoto | null;
  status: "idle" | "loading" | "error";
  onChoose: (file: File | undefined) => void;
  onClear: () => void;
  onNext: () => void;
};

/** 1. 사진찍기: 내 책을 찍거나 사진첩에서 고르기 */
export default function StepPhoto({ photo, status, onChoose, onClear, onNext }: Props) {
  return (
    <div>
      <h3 className="font-display text-3xl">📸 내 책을 찍어 주세요</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">
        표지가 잘 보이게 찍으면 표지 색으로 옷을 입혀 드려요. 휴대폰에서는 카메라가 바로 열려요.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {/* capture: 휴대폰에서는 뒤쪽 카메라를 바로 엽니다 */}
        <label className="cursor-pointer rounded-full bg-ink px-5 py-3 font-bold text-yellow hover:opacity-90">
          카메라로 찍기
          <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => onChoose(e.target.files?.[0])} />
        </label>
        <label className="cursor-pointer rounded-full border-2 border-ink bg-white px-5 py-3 font-bold hover:bg-paper">
          사진첩에서 고르기
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => onChoose(e.target.files?.[0])} />
        </label>
      </div>

      {status === "loading" && <p className="mt-4 text-sm">표지 색을 읽는 중…</p>}
      {status === "error" && <p className="mt-4 text-sm font-bold text-red-600">사진을 읽지 못했어요. 다른 사진으로 해 볼까요?</p>}

      {photo && (
        <div className="mt-5 rounded-[var(--radius)] border-2 border-ink bg-paper p-4">
          <p className="text-sm font-bold">표지에서 찾은 색</p>
          <div className="mt-2 flex gap-2">
            {photo.palette.map((c) => (
              <span key={c} className="h-9 w-9 rounded-full border-2 border-ink" style={{ background: c }} title={c} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={onNext} className="rounded-full bg-ink px-5 py-2 font-bold text-yellow">
              다음: 책 읽기 →
            </button>
            <button type="button" onClick={onClear} className="rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold">
              사진 지우기
            </button>
          </div>
        </div>
      )}

      <p className="mt-5 text-xs text-ink/60">🔒 사진은 내 기기 안에서만 쓰여요. 어디에도 올라가지 않아요.</p>
    </div>
  );
}
