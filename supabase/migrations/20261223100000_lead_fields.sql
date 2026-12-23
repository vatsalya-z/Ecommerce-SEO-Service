-- Extends lead capture. Row level security stays on with no policies, so the
-- public API roles can neither read nor write; only the server's service role can.

alter table public.leads rename column website to website_url;
alter table public.leads rename column platform to ecommerce_platform;
alter table public.leads rename column source to form_type;

alter table public.leads drop constraint if exists leads_source_check;
alter table public.leads add constraint leads_form_type_check check (form_type in ('contact', 'audit', 'pricing'));

alter table public.leads
  add column whatsapp text check (char_length(whatsapp) <= 20),
  add column product_count integer check (product_count between 0 and 10000000),
  add column primary_problem text check (char_length(primary_problem) <= 60),
  add column monthly_budget text check (char_length(monthly_budget) <= 40),
  add column selected_plan text check (selected_plan in ('Silver', 'Gold', 'Platinum', 'Custom')),
  add column lead_source text check (char_length(lead_source) <= 100),
  add column landing_page text check (char_length(landing_page) <= 300),
  add column utm_source text check (char_length(utm_source) <= 100),
  add column utm_medium text check (char_length(utm_medium) <= 100),
  add column utm_campaign text check (char_length(utm_campaign) <= 100),
  add column referrer text check (char_length(referrer) <= 300),
  add column consent boolean not null default true check (consent),
  -- Same form, same details, same day: stored once.
  add column fingerprint text check (char_length(fingerprint) = 64);

alter table public.leads alter column consent drop default;
alter table public.leads drop column consented_at;

create unique index leads_fingerprint_idx on public.leads (fingerprint);
