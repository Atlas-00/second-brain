create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  timezone text not null default 'UTC',
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  color text not null default '#6d4aff',
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.habit_checks (
  habit_id uuid not null,
  user_id uuid not null,
  checked_on date not null,
  primary key (habit_id, checked_on),
  foreign key (habit_id, user_id) references public.habits (id, user_id) on delete cascade
);

create index habits_user on public.habits (user_id);
create index habit_checks_user_day on public.habit_checks (user_id, checked_on);

alter table public.profiles enable row level security;
alter table public.habits enable row level security;
alter table public.habit_checks enable row level security;

create policy "own profile" on public.profiles for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "own habits" on public.habits for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "own checks" on public.habit_checks for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);