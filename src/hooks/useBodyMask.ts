"use client";

import { useEffect, useState } from "react";
import { bodyMask, toWalls } from "@/lib/silhouette";

export type MaskState =
  | { status: "loading" }
  | { status: "ready"; url: string }
  | { status: "error" };

// 몸 모양을 계산할 때 쓰는 축소 비율. 원본 그대로는 느려서 절반 크기로 계산합니다.
const SCALE = 0.5;

/**
 * 캐릭터 그림에서 몸 모양을 찾아 CSS mask 로 쓸 수 있는 그림 주소(data URL)를 만듭니다.
 * excludeAt 은 원본 좌표 기준 '빼 줄 칸' 안의 한 점 (예: 손에 든 책 한가운데).
 */
export function useBodyMask(src: string, excludeAt: Array<[number, number]>): MaskState {
  const [state, setState] = useState<MaskState>({ status: "loading" });
  const excludeKey = JSON.stringify(excludeAt);

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading" });
    loadMask(src, excludeKey).then(
      (url) => !cancelled && setState({ status: "ready", url }),
      () => !cancelled && setState({ status: "error" }),
    );
    return () => {
      cancelled = true;
    };
  }, [src, excludeKey]);

  return state;
}

// 첫 화면과 옷장이 같은 그림을 쓰므로, 계산은 한 번만 하고 결과를 나눠 씁니다.
const cache = new Map<string, Promise<string>>();

export function loadMask(src: string, excludeKey: string): Promise<string> {
  const key = `${src}|${excludeKey}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const job = computeMask(src, JSON.parse(excludeKey) as Array<[number, number]>);
  job.catch(() => cache.delete(key)); // 실패하면 다음에 다시 시도
  cache.set(key, job);
  return job;
}

async function computeMask(src: string, excludeAt: Array<[number, number]>): Promise<string> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const w = Math.max(1, Math.round(img.naturalWidth * SCALE));
  const h = Math.max(1, Math.round(img.naturalHeight * SCALE));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas 없음");
  ctx.drawImage(img, 0, 0, w, h);
  const walls = toWalls(ctx.getImageData(0, 0, w, h).data, w, h);
  const seeds = excludeAt.map(
    ([x, y]) => [Math.round((x / 1414) * w), Math.round((y / 2000) * h)] as [number, number],
  );
  const body = bodyMask(walls, 1, seeds);

  const out = ctx.createImageData(w, h);
  for (let i = 0; i < body.data.length; i++) {
    out.data[i * 4 + 3] = body.data[i] ? 255 : 0;
  }
  ctx.putImageData(out, 0, 0);
  return canvas.toDataURL("image/png");
}
