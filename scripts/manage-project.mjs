#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { supaFetch } from "../shared/supabase/db.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = path.resolve(__dirname, "..");
const AGENTS_MD = path.join(WORKSPACE_ROOT, "AGENTS.md");
const SKILLS_DIR = path.join(WORKSPACE_ROOT, ".agents", "skills");
const RESERVED_SLUGS = new Set(["add", "delete", "list", "help", "all", "new", "remove"]);

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positional.push(argv[i]);
    }
  }
  return { positional, flags };
}

function validateSlug(slug) {
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
    throw new Error("Slug project wajib lowercase huruf/angka/tanda hubung (contoh: kuliner-bandung).");
  }
  if (RESERVED_SLUGS.has(slug)) {
    throw new Error(`Slug '${slug}' adalah nama command bawaan dan tidak bisa dipakai sebagai slug project.`);
  }
}

function readProjectsFromAgents() {
  const content = fs.readFileSync(AGENTS_MD, "utf8");
  const lines = content.split(/\r?\n/);
  const projects = [];
  let inTable = false;

  for (const line of lines) {
    if (line.startsWith("## Daftar Project")) {
      inTable = true;
      continue;
    }
    if (inTable && line.startsWith("## ")) break;
    if (!inTable) continue;

    const match = line.match(/^\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|\s*(.+?)\s*\|$/);
    if (match) {
      projects.push({
        slug: match[1],
        command: match[2],
        folderPath: match[3],
        focus: match[4],
      });
      continue;
    }
    // Fallback untuk format lama 3 kolom
    const legacy = line.match(/^\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|\s*(.+?)\s*\|$/);
    if (legacy) {
      projects.push({
        slug: legacy[1],
        command: `/${legacy[1]}`,
        folderPath: legacy[2],
        focus: legacy[3],
      });
    }
  }
  return projects;
}

function upsertProjectInAgents({ slug, folderPath, focus }) {
  const content = fs.readFileSync(AGENTS_MD, "utf8");
  const lines = content.split(/\r?\n/);
  const newRow = `| \`${slug}\` | \`/${slug}\` | \`${folderPath}\` | ${focus} |`;

  let sectionStart = -1;
  let lastTableRow = -1;
  let existingRowIdx = -1;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("## Daftar Project")) {
      sectionStart = i;
      continue;
    }
    if (sectionStart !== -1 && lines[i].startsWith("## ")) break;
    if (sectionStart !== -1 && lines[i].startsWith("|")) {
      lastTableRow = i;
      if (lines[i].startsWith(`| \`${slug}\` |`)) {
        existingRowIdx = i;
      }
    }
  }

  if (lastTableRow === -1) {
    throw new Error("Tabel '## Daftar Project' tidak ditemukan di AGENTS.md.");
  }

  if (existingRowIdx !== -1) {
    lines[existingRowIdx] = newRow;
  } else {
    lines.splice(lastTableRow + 1, 0, newRow);
  }

  fs.writeFileSync(AGENTS_MD, lines.join("\n"), "utf8");
}

function removeProjectFromAgents(slug) {
  const content = fs.readFileSync(AGENTS_MD, "utf8");
  const lines = content.split(/\r?\n/);
  const filtered = lines.filter((line) => !line.startsWith(`| \`${slug}\` |`));
  fs.writeFileSync(AGENTS_MD, filtered.join("\n"), "utf8");
}

function buildProjectSkillContent({ slug, name, folderPath, focus }) {
  return `---
name: ${slug}
description: >-
  Aktifkan konteks project ${name} (${folderPath}) untuk riset, penulisan naskah, produksi konten,
  atau analisa performa. Gunakan saat user memanggil /${slug} atau meminta pekerjaan untuk project ${name}.
---

# Project Context — ${name} (\`/${slug}\`)

Project ini dikunci ke direktori \`${folderPath}\`.
Fokus utama: ${focus}.

## Langkah Wajib Sebelum Eksekusi

1. Baca dokumen identitas & aturan project:
   - \`${folderPath}/brief.md\`
   - \`${folderPath}/style.md\` (header & indeks style project)
   - \`${folderPath}/learnings.md\` (patuhi pola \`proven\`, hindari pola \`avoid\`)
   - Cek isi \`${folderPath}/preferensi/\` bila perlu acuan visual.
2. **Pemilihan Style Spesifik:**
   - Periksa tabel **Katalog Style** di \`${folderPath}/style.md\`.
   - Jika user menyebut nama style atau konteks konten membutuhkan style tertentu, **wajib buka file detail \`style-<nama>.md\`** yang tertaut dari \`${folderPath}/style.md\`.
   - Jika belum ada style spesifik yang cocok, ikuti aturan global di \`${folderPath}/style.md\` atau tawarkan membuat file detail \`${folderPath}/styles/style-<nama>.md\`.
3. **Jalankan SOP Sub-Agent Sesuai Tugas:**
   - Riset / naskah -> ikuti \`agents/writer.md\`
   - Produksi video / gambar / carousel / audio -> ikuti \`agents/editor.md\` (patuhi Tool Routing Matrix)
   - Evaluasi / analisa performa -> ikuti \`agents/analyst.md\`
4. **Isolasi Project:**
   - Jangan mencampur gaya bahasa, CTA, branding, atau aset dari project lain.
   - Simpan output akhir di \`${folderPath}/output/\` dengan format \`YYYYMMDD_<no-urut>_<slug-judul>.<ext>\` (contoh: \`20261216_01_judul-konten.mp4\`).
`;
}

function createProjectFiles({ slug, name, folderPath, focus }) {
  const absDir = path.resolve(WORKSPACE_ROOT, folderPath);
  const dirs = ["styles", "preferensi", "raw", "output"];
  for (const sub of dirs) {
    fs.mkdirSync(path.join(absDir, sub), { recursive: true });
  }

  const files = {
    "brief.md": `# Brief — ${name}

- **Slug:** \`${slug}\`
- **Fokus Utama:** ${focus}
- **Target Audiens:** _[Isi target audiens]_
- **Platform Utama:** _[TikTok / Instagram / Threads / Shopee Video]_
- **Pilar Konten:**
  1. _[Pilar 1]_
  2. _[Pilar 2]_
- **CTA Utama:** _[Isi CTA]_
- **KPI Utama:** _[Views / Engagement / Klik / Leads]_
`,
    "style.md": `# Style Header — ${name}

Dokumen ini adalah **header / indeks utama** untuk seluruh style di project \`${slug}\`.
Aturan dasar di bawah berlaku untuk semua konten. Untuk panduan visual, layout, warna, dan teknis yang lebih detail, panggil file \`style-<nama>.md\` yang terdaftar pada katalog di bawah.

## Aturan Dasar (Berlaku untuk Semua Style)

- **Rasio & Format:** _[misal 9:16 (1080x1920) untuk video/reels, 4:5 untuk carousel]_
- **Tone & Gaya Bahasa:** _[Isi tone utama project]_
- **Pacing & Hook:** _[Isi aturan hook 0-3 detik & pacing]_
- **Hal yang Dihindari:**
  - _[Isi pantangan utama]_

## Katalog Style (Detail per Style)

| Nama Style | File Detail | Cocok Untuk | Referensi |
|---|---|---|---|
| _[Belum ada — tambahkan file \`styles/style-<nama>.md\`]_ | — | — | — |

## Cara Memanggil Style

1. Sebutkan nama style dari tabel **Katalog Style** di atas (misal: \`style: <nama-style>\`).
2. Agent wajib membaca aturan dasar di file ini **dan** membuka file detail \`styles/style-<nama>.md\` terkait sebelum menulis naskah atau memproduksi visual.
3. Untuk menambah style baru, buat file \`styles/style-<nama>.md\` lalu daftarkan barisnya ke tabel **Katalog Style** di atas.
`,
    "learnings.md": `# Learnings & Playbook — ${name}

Ringkasan cepat pola konten untuk project \`${slug}\`. Disinkronkan oleh agent \`analyst\`.

## Pola Proven (Prioritaskan — minimal 3 post di atas baseline)
- _Belum ada pola proven._

## Pola Avoid (Hindari — minimal 5 post di bawah baseline)
- _Belum ada pola avoid._

## Catatan Eksperimen (Testing)
- _Belum ada catatan._
`,
    "preferensi/README.md": `# Preferensi Visual — ${name}

Simpan file acuan visual (video referensi, screenshot desain, moodboard, logo/watermark) untuk project \`${slug}\` di folder ini.
Dokumentasi detail tiap style ditulis di folder \`../styles/style-<nama>.md\` dan didaftarkan di \`../style.md\`.
`,
    "styles/.gitkeep": "",
    "raw/.gitkeep": "",
    "output/.gitkeep": "",
  };

  for (const [rel, content] of Object.entries(files)) {
    const target = path.join(absDir, rel);
    if (!fs.existsSync(target)) {
      fs.writeFileSync(target, content, "utf8");
    }
  }
}

async function cmdAdd(positional, flags) {
  const [slug] = positional;
  validateSlug(slug);

  const name = flags.name || slug;
  const category = flags.category || "custom";
  const folderPath = (flags.folder || `projects/${slug}`).replace(/\\/g, "/");
  const focus = flags.focus || `Konten & produksi untuk ${name}`;
  const platforms = flags.platforms
    ? String(flags.platforms)
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
    : ["tiktok", "instagram", "threads"];

  const absProjectDir = path.resolve(WORKSPACE_ROOT, folderPath);
  const projectsRoot = path.resolve(WORKSPACE_ROOT, "projects");
  if (!absProjectDir.startsWith(projectsRoot + path.sep)) {
    throw new Error("Folder project harus berada di dalam direktori 'projects/'.");
  }

  createProjectFiles({ slug, name, folderPath, focus });
  upsertProjectInAgents({ slug, folderPath, focus });

  const skillDir = path.join(SKILLS_DIR, slug);
  fs.mkdirSync(skillDir, { recursive: true });
  fs.writeFileSync(
    path.join(skillDir, "SKILL.md"),
    buildProjectSkillContent({ slug, name, folderPath, focus }),
    "utf8"
  );

  let supabaseStatus = "skipped";
  if (!flags["skip-supabase"]) {
    try {
      await supaFetch("projects?on_conflict=slug", {
        method: "POST",
        prefer: "resolution=merge-duplicates,return=representation",
        body: { slug, name, category, folder_path: folderPath, platforms },
      });
      supabaseStatus = "synced";
    } catch (err) {
      supabaseStatus = `warning: ${err.message}`;
    }
  }

  console.log(
    JSON.stringify(
      {
        action: "add",
        slug,
        command: `/${slug}`,
        folder_path: folderPath,
        skill_path: `.agents/skills/${slug}/SKILL.md`,
        supabase: supabaseStatus,
      },
      null,
      2
    )
  );
}

async function cmdDelete(positional, flags) {
  const [slug] = positional;
  validateSlug(slug);

  if (!flags.confirm) {
    throw new Error(
      `Penghapusan project '${slug}' membutuhkan flag --confirm setelah konfirmasi eksplisit dari user.`
    );
  }

  const projects = readProjectsFromAgents();
  const found = projects.find((p) => p.slug === slug);
  const folderPath = found?.folderPath || `projects/${slug}`;
  const absProjectDir = path.resolve(WORKSPACE_ROOT, folderPath);
  const projectsRoot = path.resolve(WORKSPACE_ROOT, "projects");

  if (!absProjectDir.startsWith(projectsRoot + path.sep)) {
    throw new Error(`Path '${folderPath}' tidak aman untuk dihapus.`);
  }

  removeProjectFromAgents(slug);

  const skillDir = path.join(SKILLS_DIR, slug);
  let skillRemoved = false;
  if (fs.existsSync(skillDir)) {
    fs.rmSync(skillDir, { recursive: true, force: true });
    skillRemoved = true;
  }

  let folderRemoved = false;
  if (!flags["keep-files"] && fs.existsSync(absProjectDir)) {
    fs.rmSync(absProjectDir, { recursive: true, force: true });
    folderRemoved = true;
  }

  let supabaseStatus = "skipped";
  if (!flags["skip-supabase"]) {
    try {
      await supaFetch(`projects?slug=eq.${encodeURIComponent(slug)}`, {
        method: "DELETE",
        prefer: "return=representation",
      });
      supabaseStatus = "deleted";
    } catch (err) {
      supabaseStatus = `warning: ${err.message}`;
    }
  }

  console.log(
    JSON.stringify(
      {
        action: "delete",
        slug,
        folder_path: folderPath,
        folder_removed: folderRemoved,
        skill_removed: skillRemoved,
        supabase: supabaseStatus,
      },
      null,
      2
    )
  );
}

function cmdList() {
  const projects = readProjectsFromAgents().map((p) => ({
    slug: p.slug,
    command: p.command,
    folder: p.folderPath,
    folder_ok: fs.existsSync(path.resolve(WORKSPACE_ROOT, p.folderPath)),
    skill_ok: fs.existsSync(path.join(SKILLS_DIR, p.slug, "SKILL.md")),
  }));
  console.table(projects);
}

function showHelp() {
  console.log(`Project Manager (scripts/manage-project.mjs)

Commands:
  list
  add <slug> [--name "..."] [--category "..."] [--folder "projects/..."] [--focus "..."] [--platforms "tiktok,instagram,threads"] [--skip-supabase]
  delete <slug> --confirm [--keep-files] [--skip-supabase]
`);
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { positional, flags } = parseArgs(rest);

  if (!cmd || cmd === "--help" || cmd === "-h") {
    showHelp();
    return;
  }

  switch (cmd) {
    case "list":
      cmdList();
      break;
    case "add":
      await cmdAdd(positional, flags);
      break;
    case "delete":
      await cmdDelete(positional, flags);
      break;
    default:
      showHelp();
      process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
