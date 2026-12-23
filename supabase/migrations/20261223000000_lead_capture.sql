create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('contact', 'audit')),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  phone text check (char_length(phone) <= 20),
  website text check (char_length(website) <= 320),
  platform text check (char_length(platform) <= 40),
  message text check (char_length(message) <= 2000),
  consented_at timestamptz not null
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique check (char_length(email) <= 254),
  consented_at timestamptz not null
);

create index leads_created_at_idx on public.leads (created_at desc);

-- No policies on purpose: the public API roles get nothing. Only the server writes.
alter table public.leads enable row level security;
alter table public.newsletter_subscribers enable row level security;
revoke all on public.leads, public.newsletter_subscribers from anon, authenticated;
grant select, insert, update on public.leads, public.newsletter_subscribers to service_role;
