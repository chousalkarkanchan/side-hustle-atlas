-- Side Hustle Atlas: one row per user holding their plan, progress and activity log.
-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.user_state (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Each signed-in user can only see and change their own row.
alter table public.user_state enable row level security;

drop policy if exists "read own state"   on public.user_state;
drop policy if exists "insert own state" on public.user_state;
drop policy if exists "update own state" on public.user_state;

create policy "read own state"   on public.user_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own state" on public.user_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own state" on public.user_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Handy view for you (the site owner) in the Table Editor: how far each user has got.
-- It is not exposed to the website because it is in a private schema.
create schema if not exists admin;
create or replace view admin.user_progress as
select u.email,
       u.created_at::date                                              as signed_up,
       (current_date - u.created_at::date) + 1                         as day_number,
       jsonb_array_length(coalesce(s.data->'sha-plan', '[]'::jsonb))   as hustles_in_plan,
       (select coalesce(sum(jsonb_array_length(v)), 0)
          from jsonb_each(coalesce(s.data->'sha-progress', '{}'::jsonb)) as p(k, v)) as steps_done,
       s.updated_at                                                    as last_active
from auth.users u
left join public.user_state s on s.user_id = u.id
order by u.created_at desc;
