-- Run this in the Supabase SQL Editor for the project used by this portfolio.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(trim(name)) between 1 and 100),
  email text not null check (char_length(trim(email)) between 3 and 254),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
grant insert (user_id, name, email, message) on public.contact_messages to anon, authenticated;

drop policy if exists "Visitors can submit contact messages" on public.contact_messages;
create policy "Visitors can submit contact messages"
  on public.contact_messages for insert to anon
  with check (user_id is null);

drop policy if exists "Signed-in visitors can submit contact messages" on public.contact_messages;
create policy "Signed-in visitors can submit contact messages"
  on public.contact_messages for insert to authenticated
  with check (user_id = (select auth.uid()));
