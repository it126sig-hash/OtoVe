-- Migrasi idempoten: tambah dukungan Facebook, Cloudflare R2 media URLs, dan RLS Supabase Auth
-- Jalankan file ini di Supabase SQL Editor untuk database yang sudah ada.

-- 1. Tambah kolom media Cloudflare R2 & status post Facebook di content_items
alter table public.content_items
  add column if not exists media_url text,
  add column if not exists media_urls text[] not null default '{}',
  add column if not exists media_key text,
  add column if not exists media_expires_at timestamptz,
  add column if not exists posted_facebook boolean not null default false;

-- 2. Perbarui default platforms di tabel projects & tambahkan 'facebook' ke project yang sudah ada
alter table public.projects
  alter column platforms set default array['tiktok', 'shopee_video', 'instagram', 'threads', 'facebook'];

update public.projects
set platforms = array_append(platforms, 'facebook')
where not ('facebook' = any(platforms));

-- 3. Perbarui constraint platform di content_analytics agar menerima 'facebook'
alter table public.content_analytics
  drop constraint if exists content_analytics_platform_check;

alter table public.content_analytics
  add constraint content_analytics_platform_check
  check (platform in ('tiktok', 'shopee_video', 'instagram', 'threads', 'facebook'));

-- 4. Perbarui index untuk query posting & jadwal (siap untuk n8n / Postiz di Fase 2)
drop index if exists public.idx_content_items_post_flags;
create index if not exists idx_content_items_post_flags
  on public.content_items (project_slug, is_generated, posted_tiktok, posted_shopee_video, posted_instagram, posted_threads, posted_facebook);

create index if not exists idx_content_items_scheduled
  on public.content_items (status, scheduled_at)
  where status = 'scheduled';

-- 5. Aktifkan RLS & izinkan akses penuh hanya untuk user yang login (Supabase Auth)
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
