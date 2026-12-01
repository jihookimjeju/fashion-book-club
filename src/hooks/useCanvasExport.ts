"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BOOK_CENTER, CHARACTER_SRC } from "@/components/Character";
import { loadMask } from "@/hooks/useBodyMask";
import { canvasToBlob, renderCharacter } from "@/lib/cardCanvas";

/** 화면에서 쓰는 글꼴 이름을 그대로 캔버스에도 씁니다. */
export function pageFonts() {
  const probe = document.createElement("span");
  probe.className = "font-display";
  document.body.appendChild(probe);
  const display = getComputedStyle(probe).fontFamily;
  probe.remove();
  return { display, body: getComputedStyle(document.body).fontFamily };
}

/** 화면의 캐릭터를 한 장의 그림으로 */
export async function characterSnapshot(root: HTMLElement) {
  await document.fonts.ready;
  const maskUrl = await loadMask(CHARACTER_SRC, JSON.stringify(BOOK_CENTER));
  return renderCharacter(root, CHARACTER_SRC, maskUrl);
}

/**
 * 캔버스로 그린 그림(인증 카드 · 티셔츠 시안)을 만들고 저장 · 공유합니다.
 * draw 는 완성된 캔버스를 돌려주는 함수.
 */
export function useCanvasExport(fileName: string, shareText: string) {
  const [status, setStatus] = useState<"idle" | "making" | "ready" | "error">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const blobRef = useRef<Blob | null>(null);

  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  const make = useCallback(async (draw: () => Promise<HTMLCanvasElement>) => {
    setStatus("making");
    try {
      const blob = await canvasToBlob(await draw());
      blobRef.current = blob;
      setUrl(URL.createObjectURL(blob));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  /** 휴대폰에서는 공유 창(인스타그램 등)으로, 안 되면 false */
  const share = useCallback(async (): Promise<boolean> => {
    const blob = blobRef.current;
    if (!blob) return false;
    const file = new File([blob], fileName, { type: "image/png" });
    if (!navigator.canShare?.({ files: [file] })) return false;
    try {
      await navigator.share({ files: [file], text: shareText });
      return true;
    } catch {
      return false; // 사용자가 공유 창을 닫은 경우
    }
  }, [fileName, shareText]);

  /** 마지막으로 만든 그림 (갤러리 저장용) */
  const blob = useCallback(async () => blobRef.current, []);

  return { status, url, fileName, make, share, blob };
}
