create table if not exists public.items (
  id bigint primary key,
  name text not null,
  category text not null,
  hot_price numeric(8,2),
  iced_price numeric(8,2),
  price numeric(8,2) not null
);
alter table public.items enable row level security;
create policy "signed-in users can read items" on public.items for select to authenticated using (true);
