-- ============================================================
-- Sultan portfolio — visitor analytics schema
-- Run this whole file once in Supabase SQL Editor
-- (Project → SQL Editor → New query → paste → Run)
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- sessions ----------
-- One row per anonymous visitor (id generated client-side, stored in localStorage,
-- so returning visitors reuse it and "visits" increments instead of duplicating).
create table if not exists public.sessions (
  id uuid primary key,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  visits_count int not null default 1,
  country text,
  device text,          -- 'mobile' | 'tablet' | 'desktop'
  os text,
  browser text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  telegram_identity_id uuid
);

-- ---------- events ----------
-- Timeline of everything a session did.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  type text not null,   -- page_view | section_view | scroll_25/50/75/100 |
                         -- project_click | telegram_click | github_click |
                         -- instagram_click | portfolio_click | session_duration
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists events_session_id_idx on public.events(session_id);
create index if not exists events_created_at_idx on public.events(created_at desc);

-- ---------- telegram_identities ----------
-- Filled only when a visitor voluntarily uses Telegram Login.
create table if not exists public.telegram_identities (
  id uuid primary key default gen_random_uuid(),
  telegram_id bigint not null unique,
  username text,
  first_name text,
  last_name text,
  photo_url text,
  session_id uuid references public.sessions(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.sessions
  add constraint sessions_telegram_identity_fk
  foreign key (telegram_identity_id) references public.telegram_identities(id)
  on delete set null;

-- ---------- admins ----------
-- Whoever's Supabase Auth user id is in here can read the analytics.
-- After you sign yourself up in Supabase Auth (email/password), insert your
-- user id here — see PROJECT_README.md for the exact step.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.sessions enable row level security;
alter table public.events enable row level security;
alter table public.telegram_identities enable row level security;
alter table public.admins enable row level security;

-- Helper: is the current request from a logged-in admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- ---- sessions ----
-- Anonymous visitors can create/update session rows (their own, referenced by
-- the uuid they generated client-side) but can never read them back.
drop policy if exists "anon insert own session" on public.sessions;
create policy "anon insert own session" on public.sessions
  for insert to anon with check (true);

drop policy if exists "anon update own session" on public.sessions;
create policy "anon update own session" on public.sessions
  for update to anon using (true) with check (true);

drop policy if exists "admin read sessions" on public.sessions;
create policy "admin read sessions" on public.sessions
  for select to authenticated using (public.is_admin());

-- ---- events ----
drop policy if exists "anon insert events" on public.events;
create policy "anon insert events" on public.events
  for insert to anon with check (true);

drop policy if exists "admin read events" on public.events;
create policy "admin read events" on public.events
  for select to authenticated using (public.is_admin());

-- ---- telegram_identities ----
-- Written only via the telegram-auth Edge Function (service role — bypasses RLS).
-- Anon gets no direct access at all, in or out.
drop policy if exists "admin read telegram identities" on public.telegram_identities;
create policy "admin read telegram identities" on public.telegram_identities
  for select to authenticated using (public.is_admin());

-- ---- admins ----
drop policy if exists "admin reads own admin row" on public.admins;
create policy "admin reads own admin row" on public.admins
  for select to authenticated using (user_id = auth.uid());
