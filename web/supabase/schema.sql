-- Chạy file này trong Supabase → SQL Editor một lần.
create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  artist text default '',
  platform text default '',
  video_id text,
  source_url text,
  start_sec real default 0,
  offset_ms integer default 0,
  lang text default 'zh',
  lines jsonb not null,
  search_text text default '',
  plays integer default 0,
  created_at timestamptz default now()
);
create index if not exists songs_title_idx on public.songs using gin (to_tsvector('simple', title || ' ' || artist));

-- Chỉ máy chủ của web (service role) được ghi; trình duyệt không truy cập trực tiếp bảng.
alter table public.songs enable row level security;

create or replace function public.song_played(song_id uuid) returns void
language sql security definer as $$ update public.songs set plays = plays + 1 where id = song_id $$;
