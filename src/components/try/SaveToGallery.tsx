"use client";

import { useState } from "react";
import { useMyUploads } from "@/hooks/useGallery";
import { uploadToGallery } from "@/lib/galleryApi";
import { LIMITS } from "@/lib/galleryRules";
import { resizeForUpload } from "@/lib/resizeImage";

type Props = { image: () => Promise<Blob | null>; book: string; caption: string; label: string };

/** 만든 카드 · 시안을 이 사이트 갤러리에 바로 저장 */
export default function SaveToGallery({ image, book, caption, label }: Props) {
  const mine = useMyUploads();
  const [nickname, setNickname] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function save() {
    if (!consent) {
      setMsg("갤러리 공개에 동의해 주세요.");
      return;
    }
    setState("saving");
    setMsg("");
    try {
      const blob = await image();
      if (!blob) throw new Error("먼저 그림을 만들어 주세요.");
      const res = await uploadToGallery({ image: await resizeForUpload(blob), nickname, book, caption, consent });
      mine.add({ id: res.id, token: res.deleteToken }); // 갤러리 목록도 함께 새로 불러옵니다
      setState("done");
      setMsg("갤러리에 저장했어요! 아래 갤러리에서 바로 볼 수 있어요.");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "저장하지 못했어요.");
    }
  }

  return (
    <div className="mt-4 rounded-2xl border-2 border-dashed border-ink/50 bg-paper p-4">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-sm font-bold">
          별명 <span className="font-normal text-ink/50">(비우면 익명의 패독모)</span>
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={LIMITS.nickname}
            className="mt-1 block w-44 rounded-xl border-2 border-ink bg-white px-3 py-2 font-normal"
          />
        </label>
        <button
          type="button"
          onClick={save}
          disabled={state === "saving" || state === "done"}
          className="rounded-full bg-green px-5 py-2.5 font-bold text-ink ring-2 ring-ink hover:opacity-90 disabled:opacity-60"
        >
          {state === "saving" ? "저장하는 중…" : state === "done" ? "✓ 갤러리에 저장됨" : label}
        </button>
      </div>
      <label className="mt-2 flex items-start gap-2 text-xs">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--ink)]" />
        이 그림과 별명이 갤러리에 바로 공개되는 것에 동의해요.
      </label>
      {msg && (
        <p className={`mt-2 text-sm font-bold ${state === "error" ? "text-red-600" : ""}`} role="status">
          {msg}
        </p>
      )}
    </div>
  );
}
