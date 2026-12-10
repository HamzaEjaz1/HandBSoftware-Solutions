-- H&B Site CRM — run in Supabase SQL Editor (Dashboard → SQL → New query)

create extension if not exists "pgcrypto";

-- Leads
create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  company text,
  service text,
  budget text,
  timeline text,
  details text,
  source text default 'contact_form',
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'won', 'lost')),
  country text,
  city text,
  notes text
);

-- Analytics events (page views, clicks, shares)
create table if not exists public.crm_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_type text not null check (event_type in ('page_view', 'click', 'share')),
  path text,
  label text,
  country text,
  city text,
  referrer text,
  session_id text,
  metadata jsonb default '{}'::jsonb
);

create index if not exists crm_events_created_at on public.crm_events (created_at desc);
create index if not exists crm_events_type on public.crm_events (event_type);
create index if not exists crm_events_country on public.crm_events (country);

-- Blog posts (CMS)
create table if not exists public.crm_blog_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  author text not null default 'H&B Team',
  author_role text default 'Editor',
  cover text not null default 'agents',
  image_alt text,
  tags text[] default '{}',
  location text default 'Islamabad, Pakistan',
  content text not null,
  published boolean not null default false,
  read_time text default '5 min read'
);

-- Blog comments (moderated)
create table if not exists public.crm_blog_comments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  post_slug text not null,
  author_name text not null,
  body text not null,
  approved boolean not null default false
);

create index if not exists crm_blog_comments_slug on public.crm_blog_comments (post_slug);

-- Careers
create table if not exists public.crm_jobs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  level text not null check (level in ('Internship', 'Experienced')),
  summary text not null,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists public.crm_job_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  job_id uuid references public.crm_jobs (id) on delete set null,
  job_title text,
  name text not null,
  email text not null,
  phone text,
  message text,
  country text
);

-- RLS
alter table public.crm_leads enable row level security;
alter table public.crm_events enable row level security;
alter table public.crm_blog_posts enable row level security;
alter table public.crm_blog_comments enable row level security;
alter table public.crm_jobs enable row level security;
alter table public.crm_job_applications enable row level security;

-- Public can insert leads & events & comments & applications
create policy "public insert leads" on public.crm_leads for insert to anon, authenticated with check (true);
create policy "public insert events" on public.crm_events for insert to anon, authenticated with check (true);
create policy "public insert comments" on public.crm_blog_comments for insert to anon, authenticated with check (true);
create policy "public insert applications" on public.crm_job_applications for insert to anon, authenticated with check (true);

-- Public read published blogs, approved comments, active jobs
create policy "public read published blogs" on public.crm_blog_posts for select to anon, authenticated
  using (published = true);
create policy "public read approved comments" on public.crm_blog_comments for select to anon, authenticated
  using (approved = true);
create policy "public read active jobs" on public.crm_jobs for select to anon, authenticated
  using (active = true);

-- Service role bypasses RLS (used from Vercel admin API with service key)