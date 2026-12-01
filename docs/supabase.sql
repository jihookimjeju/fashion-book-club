-- 패션독서모임 갤러리: Supabase 에서 한 번만 실행하세요 (SQL Editor 에 붙여 넣고 Run).

-- 1) 사진 정보 표
create table if not exists public.gallery_items (
  id uuid primary key,
  nickname text not null check (char_length(nickname) <= 20),
  book text not null default '' check (char_length(book) <= 40),
  caption text not null default '' check (char_length(caption) <= 120),
  mime text not null check (mime in ('image/jpeg', 'image/png', 'image/webp')),
  status text not null default 'approved' check (status in ('pending', 'approved', 'hidden')),
  delete_token_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists gallery_items_status_created on public.gallery_items (status, created_at desc);

-- 서버(비밀 키)만 읽고 쓰도록, 화면에서 직접 접근하는 길은 막아 둡니다.
alter table public.gallery_items enable row level security;

-- 2) 사진 파일 폴더 (비공개). 사진은 서버의 /api/gallery/image/:id 를 거쳐서만 보여 줍니다.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', false, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
