"use client";

import { useEffect, useState } from "react";
import { LINKS, NOTICE } from "@/lib/brand";
import { daysLeft, isNoticeOpen } from "@/lib/notice";

/** 맨 위 띠 배너. 마감일이 지나면 보이지 않습니다. */
export default function NoticeBar() {
  // 날짜는 브라우저에서 계산합니다 (빌드한 날짜로 굳지 않게).
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    setLeft(isNoticeOpen(NOTICE.until) ? daysLeft(NOTICE.until) : null);
  }, []);

  if (left === null) return null;
  const dday = left === 0 ? "오늘 마감" : `D-${left}`;
  const item = `📣 ${NOTICE.text} · ${dday}`;

  return (
    <a
      href={LINKS.apply}
      target="_blank"
      rel="noreferrer"
      className="block overflow-hidden bg-ink py-2 text-sm font-bold text-yellow"
      aria-label={`${NOTICE.text} (${dday}) ${NOTICE.cta}`}
    >
      <div className="marquee flex w-max gap-16 whitespace-nowrap" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>
            {item} <u>{NOTICE.cta} →</u>
          </span>
        ))}
      </div>
    </a>
  );
}
