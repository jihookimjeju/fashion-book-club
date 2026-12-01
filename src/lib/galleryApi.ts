// 화면 → 서버 갤러리 주소 부르기. 화면 파일에서 fetch 를 직접 쓰지 않고 이 함수들을 씁니다.
import type { PublicItem } from "@/lib/galleryRules";

async function json<T>(res: Response): Promise<T> {
  const body = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(body.error || "서버와 연결하지 못했어요.");
  return body;
}

export async function fetchGallery(): Promise<PublicItem[]> {
  return (await json<{ items: PublicItem[] }>(await fetch("/api/gallery", { cache: "no-store" }))).items;
}

export type UploadInput = { image: Blob; nickname: string; book: string; caption: string; consent: boolean };

export async function uploadToGallery(input: UploadInput): Promise<{ id: string; deleteToken: string }> {
  const form = new FormData();
  form.set("image", input.image, "photo.jpg");
  form.set("nickname", input.nickname);
  form.set("book", input.book);
  form.set("caption", input.caption);
  form.set("consent", input.consent ? "yes" : "no");
  return json(await fetch("/api/gallery", { method: "POST", body: form }));
}

export async function fetchMine(id: string, token: string): Promise<PublicItem | null> {
  const res = await fetch(`/api/gallery/${id}`, { headers: { "x-delete-token": token }, cache: "no-store" });
  if (res.status === 404) return null;
  return (await json<{ item: PublicItem }>(res)).item;
}

export async function deleteMine(id: string, token: string): Promise<void> {
  await json(await fetch(`/api/gallery/${id}`, { method: "DELETE", headers: { "x-delete-token": token } }));
}

// ── 운영진 ──
export async function adminList(token: string, status: string): Promise<{ items: PublicItem[]; storage: string }> {
  return json(await fetch(`/api/admin/gallery?status=${encodeURIComponent(status)}`, { headers: { "x-admin-token": token }, cache: "no-store" }));
}

export async function adminAction(token: string, id: string, action: "approve" | "hide" | "pending" | "delete"): Promise<void> {
  await json(
    await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "x-admin-token": token, "content-type": "application/json" },
      body: JSON.stringify({ id, action }),
    }),
  );
}

/** 운영진 화면용: 열쇠를 머리글로 보내 사진을 받아 화면 주소로 바꿉니다 (주소창에 열쇠가 남지 않게). */
export async function adminImageUrl(token: string, id: string): Promise<string> {
  const res = await fetch(`/api/gallery/image/${id}`, { headers: { "x-admin-token": token } });
  if (!res.ok) throw new Error("사진을 불러오지 못했어요.");
  return URL.createObjectURL(await res.blob());
}
