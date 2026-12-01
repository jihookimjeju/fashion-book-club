"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadImage } from "@/lib/cardCanvas";
import { extractPalette } from "@/lib/palette";

export type BookPhoto = { url: string; img: HTMLImageElement; palette: string[] };

/**
 * 내 책 사진을 고르면(또는 찍으면) 미리보기 주소와 표지 대표 색을 만들어 줍니다.
 * 사진은 이 기기 안에서만 다루고 서버로 보내지 않습니다.
 */
export function useBookPhoto() {
  const [photo, setPhoto] = useState<BookPhoto | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const urlRef = useRef<string | null>(null);

  const release = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  };
  useEffect(() => release, []);

  const choose = useCallback(async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const url = URL.createObjectURL(file);
      const img = await loadImage(url);
      // 색은 작게 줄인 그림에서 뽑아도 충분하고 훨씬 빠릅니다.
      const size = 96;
      const c = document.createElement("canvas");
      c.width = size;
      c.height = Math.max(1, Math.round((img.height / img.width) * size));
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("canvas 없음");
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const palette = extractPalette(ctx.getImageData(0, 0, c.width, c.height).data, 5);
      release();
      urlRef.current = url;
      setPhoto({ url, img, palette });
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }, []);

  const clear = useCallback(() => {
    release();
    setPhoto(null);
    setStatus("idle");
  }, []);

  return { photo, status, choose, clear };
}
