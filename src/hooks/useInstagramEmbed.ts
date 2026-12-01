"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const SCRIPT_SRC = "https://www.instagram.com/embed.js";
let scriptPromise: Promise<void> | null = null;

// 인스타그램 공식 임베드 스크립트는 한 번만 불러옵니다.
function loadScript(): Promise<void> {
  if (window.instgrm) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null; // 다음에 다시 시도할 수 있게
      reject(new Error("embed.js 를 불러오지 못했어요"));
    };
    document.body.appendChild(s);
  });
  return scriptPromise;
}

export type EmbedStatus = "loading" | "ready" | "error";

/**
 * 게시물 주소를 받아 인스타그램 임베드를 붙입니다.
 * 임베드 스크립트가 DOM 을 직접 바꾸기 때문에, React 가 관리하지 않는 빈 div(ref) 안에 넣습니다.
 */
export function useInstagramEmbed(permalink: string, timeoutMs = 10000) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<EmbedStatus>("loading");

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    let done = false;
    setStatus("loading");

    const quote = document.createElement("blockquote");
    quote.className = "instagram-media";
    quote.setAttribute("data-instgrm-permalink", permalink);
    quote.setAttribute("data-instgrm-version", "14");
    quote.style.margin = "0";
    quote.style.width = "100%";
    quote.style.minWidth = "0";
    box.replaceChildren(quote);

    // 임베드가 iframe 으로 바뀌면 다 불러온 것으로 봅니다.
    const observer = new MutationObserver(() => {
      const frame = box.querySelector("iframe");
      if (frame && !done) {
        frame.addEventListener(
          "load",
          () => {
            if (done) return;
            done = true;
            setStatus("ready");
          },
          { once: true },
        );
      }
    });
    observer.observe(box, { childList: true, subtree: true });

    const timer = window.setTimeout(() => {
      if (!done) {
        done = true;
        setStatus("error");
      }
    }, timeoutMs);

    loadScript()
      .then(() => window.instgrm?.Embeds.process())
      .catch(() => {
        if (!done) {
          done = true;
          setStatus("error");
        }
      });

    return () => {
      done = true;
      observer.disconnect();
      window.clearTimeout(timer);
      box.replaceChildren();
    };
  }, [permalink, timeoutMs]);

  return { ref, status };
}
