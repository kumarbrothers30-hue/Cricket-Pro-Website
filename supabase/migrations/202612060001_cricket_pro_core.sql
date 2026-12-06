create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 phone text unique,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.booking_requests (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 event_type text not null check (event_type in ('cricket_match','cricket_tournament')),
 event_name text not null check (char_length(event_name) between 2 and 120),
 team_name text not null check (char_length(team_name) between 2 and 80),
 contact_name text not null check (char_length(contact_name) between 2 and 80),
 status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
 created_at timestamptz not null default now()
);
create table if not exists public.demo_wallet_events (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 event_type text not null check (event_type in ('demo_credit','demo_reset','admin_adjustment')),
 amount integer not null check (amount between -100000 and 100000),
 note text not null default 'Virtual demo coins only',
 created_at timestamptz not null default now()
);
create table if not exists public.sports_activity (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 activity_type text not null check (activity_type in ('quiz','match_view')),
 points integer not null default 0 check (points between 0 and 100),
 created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.booking_requests enable row level security;
alter table public.demo_wallet_events enable row level security;
alter table public.sports_activity enable row level security;
create policy "profile read own" on public.profiles for select to authenticated using (auth.uid()=id);
create policy "profile insert own" on public.profiles for insert to authenticated with check (auth.uid()=id);
create policy "profile update own" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "booking read own" on public.booking_requests for select to authenticated using (auth.uid()=user_id);
create policy "booking create own" on public.booking_requests for insert to authenticated with check (auth.uid()=user_id);
create policy "wallet read own" on public.demo_wallet_events for select to authenticated using (auth.uid()=user_id);
create policy "activity read own" on public.sports_activity for select to authenticated using (auth.uid()=user_id);
create policy "activity create own" on public.sports_activity for insert to authenticated with check (auth.uid()=user_id);
create or replace function public.cricket_pro_new_user()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.profiles(id,phone,display_name)
 values(new.id,new.phone,coalesce(new.raw_user_meta_data->>'display_name',''))
 on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists cricket_pro_auth_user_created on auth.users;
create trigger cricket_pro_auth_user_created after insert on auth.users
for each row execute procedure public.cricket_pro_new_user();
-- Wallet has no client write policy: no real-money funds or wagering are supported.
