"use client";

import { useMemo, useState } from "react";
import { useInstagramEmbed } from "@/hooks/useInstagramEmbed";
import { COPY, LINKS } from "@/lib/brand";
import { POSTS, allTags, filterByTag, formatDate, postUrl, sortByLatest, type Post } from "@/lib/posts";

const FIRST_COUNT = 3;

function PostCard({ post }: { post: Post }) {
  const url = postUrl(post);
  const { ref, status } = useInstagramEmbed(url);

  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--radius)] border-2 border-ink bg-white">
      <div className="p-5">
        <p className="text-xs font-bold text-ink/60">
          {formatDate(post.date)} · {post.kind === "reel" ? "릴스" : "게시물"}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight">{post.title}</h3>
        <p className="mt-2 text-sm leading-relaxed">{post.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1">
          {post.tags.map((t) => (
            <li key={t} className="rounded-full bg-lime px-2 py-0.5 text-xs font-bold">
              #{t}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mt-auto border-t-2 border-ink bg-paper p-3">
        {status === "loading" && <p className="py-10 text-center text-sm text-ink/60">{COPY.embedLoading}</p>}
        {status === "error" && (
          <a href={url} target="_blank" rel="noreferrer" className="block py-10 text-center text-sm font-bold underline">
            {COPY.embedFallback} →
          </a>
        )}
        {/* 인스타그램 스크립트가 이 안을 직접 채웁니다 */}
        <div ref={ref} className={status === "error" ? "hidden" : ""} />
      </div>
    </article>
  );
}

/** 인스타그램 활동 기록 */
export default function ActivityLog() {
  const [tag, setTag] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const sorted = useMemo(() => sortByLatest(POSTS), []);
  const tags = useMemo(() => allTags(sorted), [sorted]);
  const list = filterByTag(sorted, tag);
  const shown = showAll ? list : list.slice(0, FIRST_COUNT);

  return (
    <section id="log" className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-4xl">{COPY.logTitle}</h2>
            <p className="mt-2">{COPY.logBody}</p>
          </div>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-lime">
            @fashion_bookclub →
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="태그로 거르기">
          {[null, ...tags].map((t) => (
            <button
              key={t ?? "all"}
              type="button"
              aria-pressed={tag === t}
              onClick={() => {
                setTag(t);
                setShowAll(false);
              }}
              className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${tag === t ? "bg-ink text-lime" : "bg-white"}`}
            >
              {t ? `#${t}` : "전체"}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="mt-8 rounded-[var(--radius)] border-2 border-dashed border-ink p-8 text-center">아직 이 태그의 기록이 없어요.</p>
        ) : (
          // 인스타그램 임베드는 최소 너비가 326px 이라, 칸이 그보다 좁아지지 않게 합니다.
          <div className="mt-8 grid items-start gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))]">
            {shown.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}

        {!showAll && list.length > FIRST_COUNT && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll(true)} className="rounded-full border-2 border-ink bg-white px-6 py-3 font-bold hover:bg-lime">
              기록 {list.length - FIRST_COUNT}개 더 보기
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
