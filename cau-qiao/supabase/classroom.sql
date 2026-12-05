-- Cầu · 桥 — tài khoản, lớp học, lịch học. Chạy một lần trong Supabase → SQL Editor.
-- Tài khoản đầu tiên đăng ký sẽ là giáo viên (đã duyệt). Các tài khoản sau là học viên, chờ giáo viên duyệt.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  full_name text,
  role text not null default 'student' check (role in ('teacher', 'student')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'blocked')),
  course text not null default 'zh',
  level text,
  note text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare first boolean;
begin
  select not exists (select 1 from public.profiles where role = 'teacher') into first;
  insert into public.profiles (id, email, full_name, role, status, course)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
          case when first then 'teacher' else 'student' end,
          case when first then 'approved' else 'pending' end,
          coalesce(new.raw_user_meta_data->>'course', 'zh'));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher' and status = 'approved')
$$;
create or replace function public.is_approved() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and status = 'approved')
$$;

-- học viên chỉ được sửa tên, khóa học, cấp; vai trò và trạng thái chỉ giáo viên đổi
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_teacher() then
    new.role := old.role; new.status := old.status; new.note := old.note; new.email := old.email;
  end if;
  return new;
end $$;
drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles for each row execute function public.guard_profile();

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  course text not null default 'zh',
  level text,
  weekdays int[] not null default '{}',          -- 1 = thứ Hai … 7 = Chủ nhật
  start_time time not null default '19:30',
  duration_min int not null default 90,
  tz text not null default 'Asia/Ho_Chi_Minh',
  start_date date not null default current_date,
  end_date date,
  color text default '#0066cc',
  active boolean not null default true,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  class_id uuid references public.classes on delete cascade,
  student_id uuid references public.profiles on delete cascade,
  primary key (class_id, student_id)
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  starts_at timestamptz not null,
  lesson_id text,
  progress text,
  homework text,
  status text not null default 'done' check (status in ('done', 'cancelled')),
  created_at timestamptz not null default now(),
  unique (class_id, starts_at)
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles on delete cascade default auth.uid(),
  title text not null,
  weekdays int[] not null default '{}',
  start_time time not null,
  duration_min int not null default 30,
  tz text not null default 'Asia/Ho_Chi_Minh',
  created_at timestamptz not null default now()
);

create or replace function public.in_class(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.class_members m join public.profiles p on p.id = m.student_id
                 where m.class_id = c and m.student_id = auth.uid() and p.status = 'approved')
$$;

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.sessions enable row level security;
alter table public.events enable row level security;

drop policy if exists p_sel on public.profiles;  create policy p_sel on public.profiles for select using (id = auth.uid() or public.is_teacher()
  or (public.is_approved() and role = 'teacher'));
drop policy if exists p_upd on public.profiles;  create policy p_upd on public.profiles for update using (id = auth.uid() or public.is_teacher());
drop policy if exists p_del on public.profiles;  create policy p_del on public.profiles for delete using (public.is_teacher());

drop policy if exists c_sel on public.classes;   create policy c_sel on public.classes for select using (public.is_teacher() or public.in_class(id));
drop policy if exists c_all on public.classes;   create policy c_all on public.classes for all using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists m_sel on public.class_members; create policy m_sel on public.class_members for select using (public.is_teacher() or student_id = auth.uid());
drop policy if exists m_all on public.class_members; create policy m_all on public.class_members for all using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists s_sel on public.sessions;  create policy s_sel on public.sessions for select using (public.is_teacher() or public.in_class(class_id));
drop policy if exists s_all on public.sessions;  create policy s_all on public.sessions for all using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists e_all on public.events;    create policy e_all on public.events for all using (user_id = auth.uid()) with check (user_id = auth.uid());

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.classes, public.class_members, public.sessions, public.events to authenticated;
grant execute on function public.is_teacher(), public.is_approved(), public.in_class(uuid) to authenticated;
