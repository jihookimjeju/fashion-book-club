// 갤러리 저장소 (서버 전용). 화면 코드에서 이 파일을 부르지 않습니다.
//
// - SUPABASE_URL 과 SUPABASE_SERVICE_ROLE_KEY 가 있으면 Supabase (표 + 비공개 저장 폴더)
// - 없으면 프로젝트의 .data/ 폴더 (내 컴퓨터에서 시험할 때만. 배포 서버에서는 지워질 수 있어요)
import "server-only";
import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { GalleryStatus, ImageType, PublicItem } from "@/lib/galleryRules";

export type StoredItem = {
  id: string;
  nickname: string;
  book: string;
  caption: string;
  mime: ImageType;
  status: GalleryStatus;
  deleteTokenHash: string;
  createdAt: string;
};

export interface GalleryStore {
  list(status: GalleryStatus, limit: number): Promise<StoredItem[]>;
  get(id: string): Promise<StoredItem | null>;
  create(item: StoredItem, image: Uint8Array): Promise<void>;
  setStatus(id: string, status: GalleryStatus): Promise<void>;
  remove(id: string): Promise<void>;
  readImage(item: StoredItem): Promise<Uint8Array | null>;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function newIds() {
  return { id: randomUUID(), deleteToken: randomBytes(24).toString("hex") };
}

/** 올린 사람이 가진 지우기 열쇠가 맞는지 (시간 차로 새어 나가지 않게 비교) */
export function tokenMatches(token: string, hash: string): boolean {
  const a = Buffer.from(hashToken(token), "hex");
  const b = Buffer.from(hash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function toPublic(item: StoredItem): PublicItem {
  return {
    id: item.id,
    nickname: item.nickname,
    book: item.book,
    caption: item.caption,
    createdAt: item.createdAt,
    status: item.status,
    imageUrl: `/api/gallery/image/${item.id}`,
  };
}

const EXT: Record<ImageType, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

// ── 내 컴퓨터용 (파일) ───────────────────────────────────────────────
class LocalStore implements GalleryStore {
  private dir = path.join(process.cwd(), ".data", "gallery");
  private db = path.join(this.dir, "items.json");

  private async all(): Promise<StoredItem[]> {
    try {
      return JSON.parse(await readFile(this.db, "utf8")) as StoredItem[];
    } catch {
      return [];
    }
  }
  private async save(items: StoredItem[]) {
    await mkdir(this.dir, { recursive: true });
    await writeFile(this.db, JSON.stringify(items, null, 2));
  }
  private file(item: Pick<StoredItem, "id" | "mime">) {
    return path.join(this.dir, `${item.id}.${EXT[item.mime]}`);
  }

  async list(status: GalleryStatus, limit: number) {
    return (await this.all())
      .filter((i) => i.status === status)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  }
  async get(id: string) {
    return (await this.all()).find((i) => i.id === id) ?? null;
  }
  async create(item: StoredItem, image: Uint8Array) {
    await mkdir(this.dir, { recursive: true });
    await writeFile(this.file(item), image);
    await this.save([...(await this.all()), item]);
  }
  async setStatus(id: string, status: GalleryStatus) {
    await this.save((await this.all()).map((i) => (i.id === id ? { ...i, status } : i)));
  }
  async remove(id: string) {
    const items = await this.all();
    const item = items.find((i) => i.id === id);
    if (item) await rm(this.file(item), { force: true });
    await this.save(items.filter((i) => i.id !== id));
  }
  async readImage(item: StoredItem) {
    try {
      return new Uint8Array(await readFile(this.file(item)));
    } catch {
      return null;
    }
  }
}

// ── Supabase ─────────────────────────────────────────────────────────
// 표와 저장 폴더 만들기: docs/supabase.sql
const TABLE = "gallery_items";
const BUCKET = "gallery";

type Row = {
  id: string;
  nickname: string;
  book: string;
  caption: string;
  mime: ImageType;
  status: GalleryStatus;
  delete_token_hash: string;
  created_at: string;
};
const fromRow = (r: Row): StoredItem => ({
  id: r.id,
  nickname: r.nickname,
  book: r.book,
  caption: r.caption,
  mime: r.mime,
  status: r.status,
  deleteTokenHash: r.delete_token_hash,
  createdAt: r.created_at,
});

class SupabaseStore implements GalleryStore {
  constructor(private sb: SupabaseClient) {}
  private file(item: Pick<StoredItem, "id" | "mime">) {
    return `${item.id}.${EXT[item.mime]}`;
  }

  async list(status: GalleryStatus, limit: number) {
    const { data, error } = await this.sb.from(TABLE).select("*").eq("status", status).order("created_at", { ascending: false }).limit(limit);
    if (error) throw error;
    return (data as Row[]).map(fromRow);
  }
  async get(id: string) {
    const { data, error } = await this.sb.from(TABLE).select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    return data ? fromRow(data as Row) : null;
  }
  async create(item: StoredItem, image: Uint8Array) {
    const up = await this.sb.storage.from(BUCKET).upload(this.file(item), image, { contentType: item.mime, upsert: false });
    if (up.error) throw up.error;
    const { error } = await this.sb.from(TABLE).insert({
      id: item.id,
      nickname: item.nickname,
      book: item.book,
      caption: item.caption,
      mime: item.mime,
      status: item.status,
      delete_token_hash: item.deleteTokenHash,
      created_at: item.createdAt,
    });
    if (error) {
      await this.sb.storage.from(BUCKET).remove([this.file(item)]); // 표에 못 넣으면 사진도 지웁니다
      throw error;
    }
  }
  async setStatus(id: string, status: GalleryStatus) {
    const { error } = await this.sb.from(TABLE).update({ status }).eq("id", id);
    if (error) throw error;
  }
  async remove(id: string) {
    const item = await this.get(id);
    if (!item) return;
    await this.sb.storage.from(BUCKET).remove([this.file(item)]);
    const { error } = await this.sb.from(TABLE).delete().eq("id", id);
    if (error) throw error;
  }
  async readImage(item: StoredItem) {
    const { data, error } = await this.sb.storage.from(BUCKET).download(this.file(item));
    if (error || !data) return null;
    return new Uint8Array(await data.arrayBuffer());
  }
}

let store: GalleryStore | null = null;

export function getStore(): GalleryStore {
  if (store) return store;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  store = url && key ? new SupabaseStore(createClient(url, key, { auth: { persistSession: false } })) : new LocalStore();
  return store;
}

/**
 * 연결 상태 점검 (값은 절대 돌려주지 않고 '있다/없다 · 된다/안 된다'만).
 * 배포 뒤 /api/status 로 DB · 사진 폴더가 실제로 붙었는지 확인할 때 씁니다.
 */
export async function checkHealth() {
  const kind = storeKind();
  const result = {
    storage: kind,
    table: "skipped" as "ok" | "error" | "skipped",
    bucket: "skipped" as "ok" | "error" | "skipped",
    approved: null as number | null,
    error: null as string | null,
  };
  try {
    const items = await getStore().list("approved", 200);
    result.approved = items.length;
    result.table = "ok";
  } catch (e) {
    result.table = "error";
    result.error = e instanceof Error ? e.message.slice(0, 120) : "표를 읽지 못했어요";
  }
  if (kind === "supabase") {
    const sb = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { error } = await sb.storage.getBucket(BUCKET);
    result.bucket = error ? "error" : "ok";
    if (error && !result.error) result.error = error.message.slice(0, 120);
  }
  return result;
}

export function storeKind(): "supabase" | "local" {
  return process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? "supabase" : "local";
}
