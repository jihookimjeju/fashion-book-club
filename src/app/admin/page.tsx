"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import { adminAction, adminImageUrl, adminList } from "@/lib/galleryApi";
import type { GalleryStatus, PublicItem } from "@/lib/galleryRules";

const TABS: { key: GalleryStatus; label: string }[] = [
  { key: "approved", label: "공개 중" },
  { key: "hidden", label: "숨김" },
  { key: "pending", label: "확인 대기" },
];

/** 운영진 화면: 갤러리 사진 숨기기 · 다시 공개 · 지우기 (ADMIN_TOKEN 열쇠 필요) */
export default function AdminPage() {
  const [token, setToken] = useState("");
  const [input, setInput] = useState("");
  const [tab, setTab] = useState<GalleryStatus>("approved");
  const [items, setItems] = useState<PublicItem[]>([]);
  const [images, setImages] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [storage, setStorage] = useState("");

  // 열쇠는 이 탭을 닫으면 잊어버리도록 sessionStorage 에만 둡니다.
  useEffect(() => {
    try {
      setToken(sessionStorage.getItem("fbc-admin") ?? "");
    } catch {
      /* 저장이 막혀 있으면 매번 입력 */
    }
  }, []);

  const load = useCallback(async () => {
    if (!token) return;
    setMsg("불러오는 중…");
    try {
      const res = await adminList(token, tab);
      setItems(res.items);
      setStorage(res.storage);
      setMsg(res.items.length ? "" : "사진이 없어요.");
      const urls: Record<string, string> = {};
      await Promise.all(res.items.map(async (it) => (urls[it.id] = await adminImageUrl(token, it.id).catch(() => ""))));
      setImages((old) => {
        Object.values(old).forEach((u) => u && URL.revokeObjectURL(u));
        return urls;
      });
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "불러오지 못했어요.");
      setItems([]);
    }
  }, [token, tab]);

  useEffect(() => {
    void load();
  }, [load]);

  async function act(id: string, action: "approve" | "hide" | "delete") {
    if (action === "delete" && !confirm("이 사진을 완전히 지울까요? 되돌릴 수 없어요.")) return;
    try {
      await adminAction(token, id, action);
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "처리하지 못했어요.");
    }
  }

  if (!token) {
    return (
      <main className="mx-auto max-w-md px-4 py-20">
        <h1 className="font-display text-4xl">운영진 화면</h1>
        <form
          className="mt-6 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              sessionStorage.setItem("fbc-admin", input);
            } catch {}
            setToken(input);
          }}
        >
          <label className="block text-sm font-bold">
            운영진 열쇠 (ADMIN_TOKEN)
            <input type="password" value={input} onChange={(e) => setInput(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-ink px-3 py-2" />
          </label>
          <button className="rounded-full bg-ink px-5 py-2 font-bold text-yellow">들어가기</button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl">갤러리 관리</h1>
        <div className="flex items-center gap-3 text-sm">
          {storage && <span className="rounded-full bg-paper px-3 py-1 ring-2 ring-ink">저장소: {storage === "supabase" ? "Supabase" : "내 컴퓨터(.data)"}</span>}
          <button
            type="button"
            className="underline"
            onClick={() => {
              try {
                sessionStorage.removeItem("fbc-admin");
              } catch {}
              setToken("");
            }}
          >
            나가기
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold ${tab === t.key ? "bg-ink text-yellow" : "bg-white"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {msg && <p className="mt-6">{msg}</p>}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {items.map((it) => (
          <li key={it.id} className="sketch overflow-hidden bg-white">
            {images[it.id] ? <img src={images[it.id]} alt="" className="aspect-[4/5] w-full object-cover" /> : <div className="aspect-[4/5] bg-paper" />}
            <div className="space-y-1 p-3 text-sm">
              <p className="font-bold">{it.nickname}</p>
              {it.book && <p>『{it.book}』</p>}
              {it.caption && <p className="text-ink/70">{it.caption}</p>}
              <p className="text-xs text-ink/50">{new Date(it.createdAt).toLocaleString("ko-KR")}</p>
              <div className="flex flex-wrap gap-1 pt-2">
                {it.status !== "approved" && (
                  <button type="button" onClick={() => act(it.id, "approve")} className="rounded-full bg-green px-3 py-1 text-xs font-bold ring-2 ring-ink">
                    공개
                  </button>
                )}
                {it.status !== "hidden" && (
                  <button type="button" onClick={() => act(it.id, "hide")} className="rounded-full bg-white px-3 py-1 text-xs font-bold ring-2 ring-ink">
                    숨기기
                  </button>
                )}
                <button type="button" onClick={() => act(it.id, "delete")} className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
                  지우기
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
