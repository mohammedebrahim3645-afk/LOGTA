-- LOGTA requests table
create extension if not exists pgcrypto;

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('buy','sell')),
  data jsonb not null,
  status text not null default 'new' check (status in ('new','contacted','done','archived')),
  created_at timestamptz not null default now()
);

alter table public.requests enable row level security;

revoke all on public.requests from anon, authenticated;
grant insert on public.requests to anon, authenticated;
grant select, update on public.requests to authenticated;

drop policy if exists "Public can submit requests" on public.requests;
create policy "Public can submit requests"
on public.requests for insert
to anon, authenticated
with check (
  type in ('buy','sell')
  and jsonb_typeof(data) = 'object'
);

-- IMPORTANT: Replace YOUR_ADMIN_EMAIL with the exact email used for the admin account.
drop policy if exists "Only LOGTA admin can read requests" on public.requests;
create policy "Only LOGTA admin can read requests"
on public.requests for select
to authenticated
using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

drop policy if exists "Only LOGTA admin can update requests" on public.requests;
create policy "Only LOGTA admin can update requests"
on public.requests for update
to authenticated
using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL')
with check ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
