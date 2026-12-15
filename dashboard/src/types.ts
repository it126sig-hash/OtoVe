export type ContentType = "video" | "image" | "carousel";

export type ContentStatus =
  | "idea"
  | "rewritten"
  | "generating"
  | "generated"
  | "scheduled"
  | "posted"
  | "failed";

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  folder_path: string;
  platforms: string[];
  created_at: string;
}

export interface ContentItem {
  id: string;
  project_slug: string;
  title: string;
  content_type: ContentType;
  research_notes: string | null;
  research_source_url: string | null;
  pattern_tag: string | null;
  is_rewritten: boolean;
  rewritten_at: string | null;
  script: string | null;
  caption: string | null;
  hashtags: string[] | null;
  is_generated: boolean;
  generated_at: string | null;
  output_abs_path: string | null;
  output_rel_path: string | null;
  output_file_exists?: boolean;
  media_url: string | null;
  media_urls: string[] | null;
  media_key: string | null;
  media_expires_at: string | null;
  posted_tiktok: boolean;
  posted_shopee_video: boolean;
  posted_instagram: boolean;
  posted_threads: boolean;
  posted_facebook: boolean;
  post_urls: Record<string, string>;
  posted_at: Record<string, string>;
  status: ContentStatus;
  affiliate_url: string | null;
  scheduled_at: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface JobLog {
  id: string;
  project_slug: string;
  content_item_id: string | null;
  actor: string;
  action: string;
  status: "started" | "success" | "failed";
  message: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

export interface LocalOutputFile {
  name: string;
  rel_path: string;
  size_bytes: number;
  modified_at: string;
}

export interface LocalOutput {
  project_slug: string;
  name: string;
  rel_path: string;
  size_bytes?: number;
  modified_at: string;
  is_dir: boolean;
  files?: LocalOutputFile[];
}

export interface OverviewResponse {
  projects: Project[];
  contentItems: ContentItem[];
  jobLogs: JobLog[];
  localOutputs: LocalOutput[];
  fetchedAt: string;
}
