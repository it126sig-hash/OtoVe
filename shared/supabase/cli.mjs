#!/usr/bin/env node
import { supaFetch, logJob, resolveMediaPaths } from "./db.mjs";
import { getR2Config, uploadOutputToR2 } from "../r2/upload.mjs";

const PLATFORMS = ["tiktok", "shopee_video", "instagram", "threads", "facebook"];

function parseFlags(args) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      const key = args[i].slice(2);
      const val = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : "true";
      flags[key] = val;
    } else {
      positional.push(args[i]);
    }
  }
  return { positional, flags };
}

function showHelp() {
  console.log(`Supabase CLI Helper (shared/supabase/cli.mjs)

Commands:
  ping
  project-add <slug> <name> <category> <folder_path> [--platforms "tiktok,instagram,facebook,threads"]
  project-delete <slug>
  pref-get <project_slug>
  pref-set <project_slug> <pref_key> <json_or_text> [--notes "..."]
  idea-add <project_slug> <title> [--type video|image|carousel] [--notes "..."] [--source "url"] [--pattern "tag"]
  mark-rewritten <content_id> [--script "..."] [--caption "..."]
  mark-generated <content_id> <file_or_dir_path> [--caption "..."] [--hashtags "tag1,tag2"] [--schedule "2026-12-16T19:00:00+07:00"] [--no-upload]
  r2-upload <content_id> <file_or_dir_path>
  schedule <content_id> <iso_datetime>
  mark-posted <content_id> <tiktok|shopee_video|instagram|threads|facebook> [--url "https://..."]
  list <project_slug>
`);
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === "--help" || cmd === "-h") {
    showHelp();
    return;
  }
  const { positional, flags } = parseFlags(rest);

  switch (cmd) {
    case "ping": {
      const rows = await supaFetch("projects?select=slug,name,category,platforms&order=slug.asc");
      console.log("Koneksi Supabase OK! Daftar projects:");
      console.table(rows);
      break;
    }

    case "project-add": {
      const [slug, name, category, folderPath] = positional;
      if (!slug || !name || !category || !folderPath) {
        throw new Error(
          'Format: project-add <slug> <name> <category> <folder_path> [--platforms "tiktok,instagram,threads"]'
        );
      }
      const platforms = flags.platforms
        ? flags.platforms
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean)
        : ["tiktok", "instagram", "facebook", "threads"];
      const rows = await supaFetch("projects?on_conflict=slug", {
        method: "POST",
        prefer: "resolution=merge-duplicates,return=representation",
        body: {
          slug,
          name,
          category,
          folder_path: folderPath.replace(/\\/g, "/"),
          platforms,
        },
      });
      console.log("Project tersimpan di Supabase:", JSON.stringify(rows[0], null, 2));
      break;
    }

    case "project-delete": {
      const [slug] = positional;
      if (!slug) throw new Error("Format: project-delete <slug>");
      const rows = await supaFetch(`projects?slug=eq.${encodeURIComponent(slug)}`, {
        method: "DELETE",
        prefer: "return=representation",
      });
      console.log(
        rows.length
          ? `Project '${slug}' dihapus dari Supabase.`
          : `Project '${slug}' tidak ditemukan di Supabase.`
      );
      break;
    }

    case "pref-get": {
      const [slug] = positional;
      if (!slug) throw new Error("Butuh <project_slug>");
      const rows = await supaFetch(
        `project_preferences?project_slug=eq.${encodeURIComponent(slug)}&select=pref_key,pref_value,notes,updated_at&order=pref_key.asc`
      );
      console.log(JSON.stringify(rows, null, 2));
      break;
    }

    case "pref-set": {
      const [slug, key, rawVal] = positional;
      if (!slug || !key || rawVal === undefined) {
        throw new Error("Format: pref-set <project_slug> <pref_key> <json_or_text>");
      }
      let prefValue;
      try {
        prefValue = JSON.parse(rawVal);
      } catch {
        prefValue = rawVal;
      }
      const rows = await supaFetch("project_preferences?on_conflict=project_slug,pref_key", {
        method: "POST",
        prefer: "resolution=merge-duplicates,return=representation",
        body: {
          project_slug: slug,
          pref_key: key,
          pref_value: prefValue,
          notes: flags.notes || null,
          updated_at: new Date().toISOString(),
        },
      });
      console.log("Preferensi tersimpan:", JSON.stringify(rows[0], null, 2));
      break;
    }

    case "idea-add": {
      const [slug, title] = positional;
      if (!slug || !title) throw new Error("Format: idea-add <project_slug> <title>");
      const rows = await supaFetch("content_items", {
        method: "POST",
        prefer: "return=representation",
        body: {
          project_slug: slug,
          title,
          content_type: flags.type || "video",
          research_notes: flags.notes || null,
          research_source_url: flags.source || null,
          pattern_tag: flags.pattern || null,
          status: "idea",
        },
      });
      const item = rows[0];
      await logJob({
        projectSlug: slug,
        contentItemId: item.id,
        actor: "writer",
        action: "add_idea",
        message: title,
      });
      console.log("Ide tersimpan:", JSON.stringify(item, null, 2));
      break;
    }

    case "mark-rewritten": {
      const [id] = positional;
      if (!id) throw new Error("Format: mark-rewritten <content_id>");
      const now = new Date().toISOString();
      const body = { is_rewritten: true, rewritten_at: now, status: "rewritten", updated_at: now };
      if (flags.script) body.script = flags.script;
      if (flags.caption) body.caption = flags.caption;
      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body,
      });
      console.log("Updated rewritten:", JSON.stringify(rows[0], null, 2));
      break;
    }

    case "mark-generated": {
      const [id, filePath] = positional;
      if (!id || !filePath) {
        throw new Error(
          'Format: mark-generated <content_id> <file_or_dir_path> [--caption "..."] [--hashtags "tag1,tag2"] [--schedule "ISO"] [--no-upload]'
        );
      }
      const existing = await supaFetch(
        `content_items?id=eq.${encodeURIComponent(id)}&select=id,project_slug,title`
      );
      if (!existing.length) throw new Error(`Content item ${id} tidak ditemukan.`);
      const item = existing[0];

      const now = new Date().toISOString();
      const { output_abs_path, output_rel_path } = resolveMediaPaths(filePath);
      const body = {
        is_generated: true,
        generated_at: now,
        output_abs_path,
        output_rel_path,
        status: "generated",
        updated_at: now,
      };
      if (flags.caption) body.caption = flags.caption;
      if (flags.hashtags) {
        body.hashtags = flags.hashtags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
      }
      if (flags.schedule) {
        body.scheduled_at = new Date(flags.schedule).toISOString();
      }

      const skipUpload = flags["no-upload"] === "true";
      if (!skipUpload && getR2Config()) {
        const r2Result = await uploadOutputToR2({
          projectSlug: item.project_slug,
          absPath: output_abs_path,
        });
        body.media_url = r2Result.media_url;
        body.media_urls = r2Result.media_urls;
        body.media_key = r2Result.media_key;
        body.media_expires_at = r2Result.media_expires_at;
        console.log(
          `Upload R2 berhasil (${r2Result.uploaded_count} file): ${r2Result.media_url}`
        );
      } else if (!skipUpload) {
        console.warn("Peringatan: Konfigurasi R2 belum lengkap di .env, skip upload cloud.");
      }

      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body,
      });
      await logJob({
        projectSlug: item.project_slug,
        contentItemId: id,
        actor: "editor",
        action: "generate_media",
        message: body.media_url || output_rel_path,
        details: { output_rel_path, media_key: body.media_key || null },
      });
      console.log("Updated generated:", JSON.stringify(rows[0], null, 2));
      break;
    }

    case "r2-upload": {
      const [id, filePath] = positional;
      if (!id || !filePath) {
        throw new Error("Format: r2-upload <content_id> <file_or_dir_path>");
      }
      const existing = await supaFetch(
        `content_items?id=eq.${encodeURIComponent(id)}&select=id,project_slug`
      );
      if (!existing.length) throw new Error(`Content item ${id} tidak ditemukan.`);
      const { output_abs_path, output_rel_path } = resolveMediaPaths(filePath);
      const r2Result = await uploadOutputToR2({
        projectSlug: existing[0].project_slug,
        absPath: output_abs_path,
      });
      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: {
          output_abs_path,
          output_rel_path,
          media_url: r2Result.media_url,
          media_urls: r2Result.media_urls,
          media_key: r2Result.media_key,
          media_expires_at: r2Result.media_expires_at,
          updated_at: new Date().toISOString(),
        },
      });
      console.log(
        `Upload R2 berhasil (${r2Result.uploaded_count} file):`,
        JSON.stringify(rows[0], null, 2)
      );
      break;
    }

    case "schedule": {
      const [id, isoDatetime] = positional;
      if (!id || !isoDatetime) {
        throw new Error('Format: schedule <content_id> "2026-12-16T19:00:00+07:00"');
      }
      const parsed = new Date(isoDatetime);
      if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Format tanggal tidak valid: ${isoDatetime}`);
      }
      const now = new Date().toISOString();
      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: {
          scheduled_at: parsed.toISOString(),
          status: "scheduled",
          updated_at: now,
        },
      });
      console.log("Konten dijadwalkan:", JSON.stringify(rows[0], null, 2));
      break;
    }

    case "mark-posted": {
      const [id, platform] = positional;
      if (!id || !PLATFORMS.includes(platform)) {
        throw new Error(`Format: mark-posted <content_id> <${PLATFORMS.join("|")}> [--url "..."]`);
      }
      const existing = await supaFetch(
        `content_items?id=eq.${encodeURIComponent(id)}&select=id,project_slug,post_urls,posted_at`
      );
      if (!existing.length) throw new Error(`Content item ${id} tidak ditemukan.`);
      const item = existing[0];
      const now = new Date().toISOString();
      const postUrls = { ...(item.post_urls || {}) };
      const postedAt = { ...(item.posted_at || {}) };
      if (flags.url) postUrls[platform] = flags.url;
      postedAt[platform] = now;

      const rows = await supaFetch(`content_items?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: {
          [`posted_${platform}`]: true,
          post_urls: postUrls,
          posted_at: postedAt,
          status: "posted",
          updated_at: now,
        },
      });
      await logJob({
        projectSlug: item.project_slug,
        contentItemId: id,
        actor: "manual",
        action: `post_${platform}`,
        message: flags.url || `Posted to ${platform}`,
      });
      console.log(`Marked posted (${platform}):`, JSON.stringify(rows[0], null, 2));
      break;
    }

    case "list": {
      const [slug] = positional;
      const filter = slug ? `project_slug=eq.${encodeURIComponent(slug)}&` : "";
      const rows = await supaFetch(
        `content_items?${filter}select=id,project_slug,title,status,is_rewritten,is_generated,posted_tiktok,posted_shopee_video,posted_instagram,posted_threads,posted_facebook,media_url,scheduled_at&order=created_at.desc&limit=20`
      );
      console.table(rows);
      break;
    }

    default:
      showHelp();
      process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
