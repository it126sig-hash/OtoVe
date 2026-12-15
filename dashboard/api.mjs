import fs from "node:fs";
import path from "node:path";
import { supaFetch, WORKSPACE_ROOT } from "../shared/supabase/db.mjs";

const MIME_TYPES = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function scanLocalOutputs(projects) {
  const results = [];
  for (const project of projects) {
    const outDir = path.resolve(WORKSPACE_ROOT, project.folder_path, "output");
    if (!fs.existsSync(outDir)) continue;
    const entries = fs.readdirSync(outDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = path.join(outDir, entry.name);
      const relPath = path.relative(WORKSPACE_ROOT, fullPath).replace(/\\/g, "/");
      if (entry.isFile()) {
        const stat = fs.statSync(fullPath);
        results.push({
          project_slug: project.slug,
          name: entry.name,
          rel_path: relPath,
          size_bytes: stat.size,
          modified_at: stat.mtime.toISOString(),
          is_dir: false,
        });
      } else if (entry.isDirectory()) {
        const subFiles = fs
          .readdirSync(fullPath, { withFileTypes: true })
          .filter((f) => f.isFile() && !f.name.startsWith("."))
          .map((f) => {
            const sf = path.join(fullPath, f.name);
            const st = fs.statSync(sf);
            return {
              name: f.name,
              rel_path: path.relative(WORKSPACE_ROOT, sf).replace(/\\/g, "/"),
              size_bytes: st.size,
              modified_at: st.mtime.toISOString(),
            };
          });
        results.push({
          project_slug: project.slug,
          name: entry.name,
          rel_path: relPath,
          is_dir: true,
          files: subFiles,
          modified_at: fs.statSync(fullPath).mtime.toISOString(),
        });
      }
    }
  }
  return results.sort((a, b) => b.modified_at.localeCompare(a.modified_at));
}

function serveMedia(req, res, relPath) {
  if (!relPath) {
    sendJson(res, 400, { error: "Missing path parameter" });
    return;
  }
  const projectsRoot = path.resolve(WORKSPACE_ROOT, "projects");
  const target = path.resolve(WORKSPACE_ROOT, relPath);
  if (!target.startsWith(projectsRoot + path.sep)) {
    sendJson(res, 403, { error: "Access denied" });
    return;
  }
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    sendJson(res, 404, { error: "File not found" });
    return;
  }

  const stat = fs.statSync(target);
  const ext = path.extname(target).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const range = req.headers.range;

  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
    const start = Number.parseInt(startStr, 10);
    const end = endStr ? Number.parseInt(endStr, 10) : stat.size - 1;
    if (Number.isNaN(start) || start >= stat.size || end >= stat.size) {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${stat.size}`);
      res.end();
      return;
    }
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${end}/${stat.size}`);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Length", end - start + 1);
    res.setHeader("Content-Type", contentType);
    fs.createReadStream(target, { start, end }).pipe(res);
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Length", stat.size);
  res.setHeader("Content-Type", contentType);
  res.setHeader("Accept-Ranges", "bytes");
  fs.createReadStream(target).pipe(res);
}

export async function handleApiRequest(req, res, next) {
  const url = new URL(req.url || "/", "http://localhost");
  if (!url.pathname.startsWith("/api/")) {
    return next ? next() : undefined;
  }

  try {
    if (req.method === "GET" && url.pathname === "/api/overview") {
      const [projects, contentItems, jobLogs, playbooks] = await Promise.all([
        supaFetch("projects?select=*&order=slug.asc"),
        supaFetch("content_items?select=*&order=created_at.desc"),
        supaFetch("job_logs?select=*&order=created_at.desc&limit=60"),
        supaFetch("pattern_playbooks?select=*&order=updated_at.desc"),
      ]);

      const enrichedItems = contentItems.map((item) => {
        const rel = item.output_rel_path;
        const abs = rel ? path.resolve(WORKSPACE_ROOT, rel) : null;
        return {
          ...item,
          output_file_exists: Boolean(abs && fs.existsSync(abs)),
        };
      });

      const localOutputs = scanLocalOutputs(projects);

      sendJson(res, 200, {
        projects,
        contentItems: enrichedItems,
        jobLogs,
        playbooks,
        localOutputs,
        fetchedAt: new Date().toISOString(),
      });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/media") {
      serveMedia(req, res, url.searchParams.get("path"));
      return;
    }

    if (req.method === "PATCH" && url.pathname.startsWith("/api/content/")) {
      const id = url.pathname.replace("/api/content/", "").trim();
      if (!id) {
        sendJson(res, 400, { error: "Missing content id" });
        return;
      }
      const body = await readJsonBody(req);
      const allowedFields = [
        "status",
        "caption",
        "scheduled_at",
        "posted_tiktok",
        "posted_shopee_video",
        "posted_instagram",
        "posted_threads",
        "posted_facebook",
        "post_urls",
        "posted_at",
      ];
      const patch = { updated_at: new Date().toISOString() };
      for (const key of allowedFields) {
        if (key in body) patch[key] = body[key];
      }
      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: patch,
      });
      sendJson(res, 200, { item: rows?.[0] || null });
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
  }
}
