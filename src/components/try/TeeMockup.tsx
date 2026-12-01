"use client";

import { useState } from "react";
import SaveToGallery from "@/components/try/SaveToGallery";
import { TEE_COLORS } from "@/lib/tee";

type Props = {
  palette: string[];
  status: "idle" | "making" | "ready" | "error";
  url: string | null;
  fileName: string;
  onMake: (shirt: string) => void;
  onShare: () => Promise<boolean>;
  blob: () => Promise<Blob | null>;
  book: string;
};

/** 내 캐릭터를 패독모 티셔츠 시안에 입혀 보기 (실제 티셔츠 배치 그대로) */
export default function TeeMockup({ palette, status, url, fileName, onMake, onShare, blob, book }: Props) {
  const [shirt, setShirt] = useState<string>(TEE_COLORS[0].hex);
  const [note, setNote] = useState("");
  const choices = [...TEE_COLORS.map((c) => ({ name: c.name, hex: c.hex })), ...palette.map((hex) => ({ name: `표지 색 ${hex}`, hex }))];

  async function share() {
    const ok = await onShare();
    setNote(ok ? "공유했어요!" : "이 기기에선 바로 공유가 안 돼요. 저장한 뒤 올려 주세요.");
  }

  return (
    <div className="mt-8 border-t-2 border-dashed border-ink/30 pt-6">
      <h4 className="font-display text-2xl">👕 내 캐릭터로 패독모 티셔츠 만들기</h4>
      <p className="mt-1 text-sm text-ink/70">
        실제 패션독서모임 티셔츠처럼, 오늘 입힌 캐릭터와 내 책을 티셔츠 시안에 올려 봐요.
      </p>

      <p className="mt-4 text-sm font-bold">티셔츠 색</p>
      <div className="mt-1 flex flex-wrap gap-2" role="radiogroup" aria-label="티셔츠 색">
        {choices.map((c) => (
          <button
            key={c.hex + c.name}
            type="button"
            role="radio"
            aria-checked={shirt === c.hex}
            aria-label={c.name}
            title={c.name}
            onClick={() => setShirt(c.hex)}
            className={`h-9 w-9 rounded-full border-2 border-ink ${shirt === c.hex ? "ring-4 ring-ink ring-offset-2" : ""}`}
            style={{ background: c.hex }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => onMake(shirt)}
        disabled={status === "making"}
        className="mt-4 rounded-full bg-ink px-6 py-3 font-bold text-yellow hover:opacity-90 disabled:opacity-50"
      >
        {status === "making" ? "티셔츠 만드는 중…" : status === "ready" ? "이 색으로 다시 만들기" : "티셔츠에 입혀 보기"}
      </button>

      {status === "error" && <p className="mt-3 text-sm font-bold text-red-600">티셔츠 시안을 만들지 못했어요. 한 번 더 눌러 주세요.</p>}

      {status === "ready" && url && (
        <div className="mt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="내 캐릭터 패독모 티셔츠 시안" className="w-full max-w-sm rounded-[var(--radius)] border-2 border-ink" />
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={url} download={fileName} className="rounded-full bg-ink px-5 py-2 font-bold text-yellow">
              ⬇ 시안 저장하기
            </a>
            <button type="button" onClick={share} className="rounded-full border-2 border-ink bg-white px-5 py-2 font-bold">
              공유하기
            </button>
          </div>
          {note && <p className="mt-2 text-sm">{note}</p>}
          <SaveToGallery image={blob} book={book} caption="내가 만든 패독모 티셔츠" label="티셔츠 시안을 갤러리에 저장" />
          <p className="mt-2 text-xs text-ink/60">저장한 그림은 티셔츠 제작 앱의 &lsquo;이미지 올리기&rsquo;에 그대로 쓸 수 있어요.</p>
        </div>
      )}
    </div>
  );
}
