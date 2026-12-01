"use client";

import { useState } from "react";
import SaveToGallery from "@/components/try/SaveToGallery";

type Props = {
  status: "idle" | "making" | "ready" | "error";
  url: string | null;
  fileName: string;
  onMake: () => void;
  onShare: () => Promise<boolean>;
  /** 갤러리에 저장할 때 쓰는 값 */
  blob: () => Promise<Blob | null>;
  book: string;
  caption: string;
};

/** 4. 뽐내기: 인증 카드를 만들어 저장하거나 공유 */
export default function StepShow({ status, url, fileName, onMake, onShare, blob, book, caption }: Props) {
  const [note, setNote] = useState("");

  async function share() {
    const ok = await onShare();
    setNote(ok ? "공유했어요!" : "이 기기에선 바로 공유가 안 돼요. 저장해서 써 주세요.");
  }

  return (
    <div>
      <h3 className="font-display text-3xl">✨ 이제 뽐낼 차례</h3>
      <p className="mt-2 text-sm text-ink/70">
        책 사진 · 오늘의 나 · 한 문장을 인증 카드 한 장으로 만들어요. 갤러리에 저장하면 바로 모두와 함께 볼 수 있어요.
      </p>

      <button
        type="button"
        onClick={onMake}
        disabled={status === "making"}
        className="mt-5 rounded-full bg-ink px-6 py-3 font-bold text-yellow hover:opacity-90 disabled:opacity-50"
      >
        {status === "making" ? "카드 만드는 중…" : status === "ready" ? "카드 다시 만들기" : "인증 카드 만들기"}
      </button>

      {status === "error" && <p className="mt-3 text-sm font-bold text-red-600">카드를 만들지 못했어요. 한 번 더 눌러 주세요.</p>}

      {status === "ready" && url && (
        <div className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="내 패션독서 인증 카드" className="w-full max-w-sm rounded-[var(--radius)] border-2 border-ink" />
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={url} download={fileName} className="rounded-full bg-ink px-5 py-2 font-bold text-yellow">
              ⬇ 저장하기
            </a>
            <button type="button" onClick={share} className="rounded-full border-2 border-ink bg-white px-5 py-2 font-bold">
              공유하기
            </button>
          </div>
          {note && <p className="mt-2 text-sm">{note}</p>}
          <SaveToGallery image={blob} book={book} caption={caption} label="인증 카드를 갤러리에 저장" />
        </div>
      )}
    </div>
  );
}
