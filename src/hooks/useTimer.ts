"use client";

import { useEffect, useState } from "react";

/** 책 읽기 타이머. 시작 · 멈춤 · 처음부터 */
export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return {
    seconds,
    running,
    toggle: () => setRunning((r) => !r),
    reset: () => {
      setRunning(false);
      setSeconds(0);
    },
  };
}
