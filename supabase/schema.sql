-- Schema Supabase untuk preferensi dinamis, pencatatan konten multi-platform, analitik, & otomasi n8n
-- Jalankan file ini di Supabase SQL Editor saat setup pertama kali.

create extension if not exists pgcrypto;

-- 1. Daftar project/akun
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null, -- 'animasi', 'personal', 'affiliate', 'properti'
  folder_path text not null,
  platforms text[] not null default array['tiktok', 'shopee_video', 'instagram', 'threads', 'facebook'],
  created_at timestamptz not null default now()
);

-- 2. Preferensi dinamis & catatan operasional per project (mudah diubah tanpa ubah schema)
create table if not exists public.project_preferences (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null references public.projects(slug) on delete cascade,
  pref_key text not null,     -- misal: 'posting_schedule', 'active_promo', 'default_hashtags', 'affiliate_links'
  pref_value jsonb not null default '{}'::jsonb,
  notes text,
  updated_at timestamptz not null default now(),
  unique (project_slug, pref_key)
);

-- 3. Pencatatan konten (riset -> rewrite -> generate -> post ke 4 platform)
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null references public.projects(slug) on delete cascade,
  title text not null,
  content_type text not null default 'video' check (content_type in ('video', 'image', 'carousel')),

  -- Tahap 1: Ide & hasil riset
  research_notes text,
  research_source_url text,
  pattern_tag text,           -- label pola dari writer untuk evaluasi analyst

  -- Tahap 2: Sudah diolah / ditulis ulang
  is_rewritten boolean not null default false,
  rewritten_at timestamptz,
  script text,
  caption text,
  hashtags text[],

  -- Tahap 3: Sudah di-generate atau belum + lokasi file
  is_generated boolean not null default false,
  generated_at timestamptz,
  output_abs_path text,       -- path absolut file di PC aktif (sesuai kebutuhan akses lokal/n8n)
  output_rel_path text,       -- path relatif dari root workspace (backup portabilitas saat pindah PC)
  media_url text,             -- URL publik Cloudflare R2 (video/image utama untuk mobile dashboard & auto-post)
  media_urls text[] not null default '{}', -- daftar URL publik R2 untuk carousel multi-slide
  media_key text,             -- object key / prefix di bucket Cloudflare R2
  media_expires_at timestamptz, -- estimasi kedaluwarsa di R2 (7 hari, sinkron dengan Lifecycle Rule R2)

  -- Tahap 4: Status post per platform
  posted_tiktok boolean not null default false,
  posted_shopee_video boolean not null default false,
  posted_instagram boolean not null default false,
  posted_threads boolean not null default false,
  posted_facebook boolean not null default false,
  post_urls jsonb not null default '{}'::jsonb,   -- {"tiktok": "...", "shopee_video": "...", "instagram": "...", "threads": "...", "facebook": "..."}
  posted_at jsonb not null default '{}'::jsonb,   -- {"tiktok": "2026-...", ...}

  -- Status ringkas pipeline & data tambahan
  status text not null default 'idea' check (
    status in ('idea', 'rewritten', 'generating', 'generated', 'scheduled', 'posted', 'failed')
  ),
  affiliate_url text,
  scheduled_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Log pekerjaan (agent lokal & n8n)
create table if not exists public.job_logs (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null references public.projects(slug) on delete cascade,
  content_item_id uuid references public.content_items(id) on delete set null,
  actor text not null,        -- 'writer', 'editor', 'analyst', 'n8n', 'manual'
  action text not null,       -- misal: 'add_idea', 'rewrite_script', 'generate_media', 'post_tiktok'
  status text not null check (status in ('started', 'success', 'failed')),
  message text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 5. Metrik performa konten pasca-post (checkpoint 3 jam, 24 jam, 3-7 hari)
create table if not exists public.content_analytics (
  id uuid primary key default gen_random_uuid(),
  content_item_id uuid not null references public.content_items(id) on delete cascade,
  project_slug text not null references public.projects(slug) on delete cascade,
  platform text not null default 'tiktok' check (platform in ('tiktok', 'shopee_video', 'instagram', 'threads', 'facebook')),
  checkpoint text not null check (checkpoint in ('early_3h', 'day_1', 'final_7d')),
  views integer not null default 0,
  likes integer not null default 0,
  comments integer not null default 0,
  shares integer not null default 0,
  saves integer not null default 0,
  avg_watch_seconds numeric(6,2),
  completion_rate numeric(5,2),
  clicks integer not null default 0,
  verdict text check (verdict in ('viral', 'good', 'average', 'poor')),
  notes text,
  checked_at timestamptz not null default now(),
  unique (content_item_id, platform, checkpoint)
);

-- 6. Playbook pola konten per project (keputusan proven / avoid setelah >= 3-5 post)
create table if not exists public.pattern_playbooks (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null references public.projects(slug) on delete cascade,
  pattern_tag text not null,
  status text not null default 'testing' check (status in ('testing', 'proven', 'avoid')),
  sample_count integer not null default 0,
  avg_views numeric(10,2),
  avg_completion_rate numeric(5,2),
  summary text,
  updated_at timestamptz not null default now(),
  unique (project_slug, pattern_tag)
);

-- Indexes
create index if not exists idx_project_preferences_slug
  on public.project_preferences (project_slug);

create index if not exists idx_content_items_project_status
  on public.content_items (project_slug, status);

create index if not exists idx_content_items_post_flags
  on public.content_items (project_slug, is_generated, posted_tiktok, posted_shopee_video, posted_instagram, posted_threads, posted_facebook);

create index if not exists idx_content_items_scheduled
  on public.content_items (status, scheduled_at)
  where status = 'scheduled';

create index if not exists idx_job_logs_project_created
  on public.job_logs (project_slug, created_at desc);

create index if not exists idx_content_analytics_project_checkpoint
  on public.content_analytics (project_slug, platform, checkpoint, checked_at desc);

create index if not exists idx_pattern_playbooks_project_status
  on public.pattern_playbooks (project_slug, status);

-- Seed awal 6 project
insert into public.projects (slug, name, category, folder_path, platforms)
values
  ('animasi-2d', 'Animasi 2D', 'animasi', 'projects/animasi-2d', array['tiktok', 'instagram', 'facebook', 'threads']),
  ('personal', 'Sosial Media Pribadi', 'personal', 'projects/personal', array['tiktok', 'instagram', 'facebook', 'threads']),
  ('affiliate-tiktok-shopee', 'Affiliate TikTok & Shopee', 'affiliate', 'projects/affiliate-tiktok-shopee', array['tiktok', 'shopee_video', 'instagram', 'facebook', 'threads']),
  ('properti-asi', 'Properti ASI', 'properti', 'projects/properti/ASI', array['tiktok', 'instagram', 'facebook', 'threads']),
  ('properti-sip', 'Properti SIP', 'properti', 'projects/properti/SIP', array['tiktok', 'instagram', 'facebook', 'threads']),
  ('properti-sipar', 'Properti SIPAR', 'properti', 'projects/properti/SIPAR', array['tiktok', 'instagram', 'facebook', 'threads'])
on conflict (slug) do nothing;

-- Row Level Security (RLS) untuk akses aman dari Dashboard Cloudflare Pages (Supabase Auth)
-- CLI lokal / n8n yang memakai SERVICE_ROLE / SECRET key otomatis bypass RLS.
alter table public.projects enable row level security;
alter table public.project_preferences enable row level security;
alter table public.content_items enable row level security;
alter table public.job_logs enable row level security;
alter table public.content_analytics enable row level security;
alter table public.pattern_playbooks enable row level security;

drop policy if exists "authenticated_all_projects" on public.projects;
create policy "authenticated_all_projects" on public.projects
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated_all_project_preferences" on public.project_preferences;
create policy "authenticated_all_project_preferences" on public.project_preferences
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated_all_content_items" on public.content_items;
create policy "authenticated_all_content_items" on public.content_items
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated_all_job_logs" on public.job_logs;
create policy "authenticated_all_job_logs" on public.job_logs
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated_all_content_analytics" on public.content_analytics;
create policy "authenticated_all_content_analytics" on public.content_analytics
  for all to authenticated using (true) with check (true);

drop policy if exists "authenticated_all_pattern_playbooks" on public.pattern_playbooks;
create policy "authenticated_all_pattern_playbooks" on public.pattern_playbooks
  for all to authenticated using (true) with check (true);
