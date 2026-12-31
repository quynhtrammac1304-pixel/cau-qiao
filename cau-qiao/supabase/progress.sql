-- Cầu · 桥 — đồng bộ tiến độ học (XP, chuỗi ngày, thẻ ôn, bài đã học) giữa các thiết bị.
-- Chạy một lần trong Supabase → SQL Editor. Mỗi tài khoản chỉ đọc/ghi được tiến độ của chính mình.
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "progress own select" on public.progress;
drop policy if exists "progress own upsert" on public.progress;
drop policy if exists "progress own update" on public.progress;
create policy "progress own select" on public.progress for select using (auth.uid() = user_id);
create policy "progress own upsert" on public.progress for insert with check (auth.uid() = user_id);
create policy "progress own update" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
