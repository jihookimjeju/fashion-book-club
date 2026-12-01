"use client";

import { useCallback, useEffect, useState } from "react";
import { deleteMine, fetchGallery, fetchMine } from "@/lib/galleryApi";
import type { PublicItem } from "@/lib/galleryRules";

/** 어딘가에서 갤러리에 저장하면 이 신호를 보내 목록을 새로 불러옵니다 */
export const GALLERY_CHANGED = "gallery:changed";

/** 공개된 갤러리 사진 */
export function useGallery() {
  const [items, setItems] = useState<PublicItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      setItems(await fetchGallery());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void reload();
    const on = () => void reload();
    window.addEventListener(GALLERY_CHANGED, on);
    return () => window.removeEventListener(GALLERY_CHANGED, on);
  }, [reload]);

  return { items, status, reload };
}

// 내가 올린 사진의 지우기 열쇠는 이 기기(브라우저)에만 보관합니다.
const KEY = "fbc-my-uploads";
type Mine = { id: string; token: string };

function readMine(): Mine[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Mine[];
    return Array.isArray(v) ? v.filter((m) => typeof m?.id === "string" && typeof m?.token === "string") : [];
  } catch {
    return [];
  }
}
function writeMine(list: Mine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* 저장이 막힌 브라우저면 이번 화면에서만 기억합니다 */
  }
}

export type MyUpload = Mine & { item: PublicItem | null };

/** 내가 올린 사진들 (확인 중 · 공개됨 상태와 지우기) */
export function useMyUploads() {
  const [list, setList] = useState<MyUpload[]>([]);

  const refresh = useCallback(async () => {
    const mine = readMine();
    const withItems = await Promise.all(
      mine.map(async (m) => ({ ...m, item: await fetchMine(m.id, m.token).catch(() => null) })),
    );
    // 서버에서 사라진(운영진이 지운) 사진은 목록에서도 뺍니다.
    const alive = withItems.filter((m) => m.item);
    writeMine(alive.map(({ id, token }) => ({ id, token })));
    setList(alive);
  }, []);

  useEffect(() => {
    void refresh();
    const on = () => void refresh();
    window.addEventListener(GALLERY_CHANGED, on);
    return () => window.removeEventListener(GALLERY_CHANGED, on);
  }, [refresh]);

  const add = useCallback(
    (m: Mine) => {
      writeMine([m, ...readMine()]);
      window.dispatchEvent(new Event(GALLERY_CHANGED));
    },
    [],
  );

  const remove = useCallback(
    async (id: string) => {
      const m = readMine().find((x) => x.id === id);
      if (!m) return;
      await deleteMine(m.id, m.token);
      writeMine(readMine().filter((x) => x.id !== id));
      window.dispatchEvent(new Event(GALLERY_CHANGED));
    },
    [],
  );

  return { list, add, remove };
}
