"use client";

import { useCallback, useEffect, useState } from "react";
import { nextLookIndex } from "@/lib/wardrobe";

/**
 * 코디를 일정 시간마다 바꿉니다. 사용자가 직접 고르면 잠시 멈춥니다.
 * '움직임 줄이기' 설정을 켠 사람에게는 저절로 바뀌지 않습니다.
 */
export function useLookCycle(count: number, intervalMs = 2600) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => nextLookIndex(i, count)), intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, count, intervalMs]);

  const choose = useCallback((i: number) => {
    setIndex(i);
    setPaused(true);
  }, []);

  return { index, paused, choose, setPaused };
}
