import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const WORKSPACE_ROOT = path.resolve(__dirname, "..", "..");

function loadEnvFile() {
  const envPath = path.join(WORKSPACE_ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile();

export function getConfig() {
  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    "";
  if (!url || !key || url.includes("your-project-id")) {
    throw new Error(
      "SUPABASE_URL atau SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY belum diisi di file .env."
    );
  }
  return { url, key };
}

export async function supaFetch(endpoint, { method = "GET", body, prefer } = {}) {
  const { url, key } = getConfig();
  const headers = {
    apikey: key,
    "Content-Type": "application/json",
  };
  // Legacy JWT keys (eyJ...) butuh Authorization Bearer; key baru (sb_secret_ / sb_publishable_) cukup header apikey
  if (!key.startsWith("sb_")) {
    headers.Authorization = `Bearer ${key}`;
  }
  if (prefer) headers.Prefer = prefer;

  const res = await fetch(`${url}/rest/v1/${endpoint}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(`Supabase ${res.status}: ${data?.message || text}`);
  }
  return data;
}

export async function logJob({ projectSlug, contentItemId = null, actor = "agent", action, status = "success", message = "", details = {} }) {
  return supaFetch("job_logs", {
    method: "POST",
    prefer: "return=representation",
    body: {
      project_slug: projectSlug,
      content_item_id: contentItemId,
      actor,
      action,
      status,
      message,
      details,
    },
  });
}

export function resolveMediaPaths(filePath) {
  const abs = path.resolve(WORKSPACE_ROOT, filePath);
  const rel = path.relative(WORKSPACE_ROOT, abs).replace(/\\/g, "/");
  return { output_abs_path: abs, output_rel_path: rel };
}
