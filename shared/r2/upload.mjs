import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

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
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
};

const MEDIA_EXTENSIONS = new Set(Object.keys(MIME_TYPES));
const RETENTION_DAYS = 7;

export function getR2Config() {
  const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
  const endpoint = (
    process.env.R2_ENDPOINT ||
    (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "")
  ).replace(/\/+$/, "");
  const publicUrl = (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, "");
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();
  const bucket = (process.env.R2_BUCKET || "").trim();

  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket || !publicUrl) {
    return null;
  }

  return { endpoint, publicUrl, accessKeyId, secretAccessKey, bucket };
}

function sha256Hex(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function hmacSha256(key, data) {
  return crypto.createHmac("sha256", key).update(data).digest();
}

function encodeKeyPath(objectKey) {
  return objectKey
    .replace(/^\/+/, "")
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
}

function sanitizeSegment(name) {
  return name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "media";
}

function signR2Put({ endpoint, bucket, accessKeyId, secretAccessKey, objectKey, contentType, payloadHash }) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";

  const parsedEndpoint = new URL(endpoint);
  const host = parsedEndpoint.host;
  const encodedKey = encodeKeyPath(objectKey);
  const canonicalUri = `/${encodeURIComponent(bucket)}/${encodedKey}`;

  const canonicalHeaders =
    `content-type:${contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return {
    url: `${endpoint}${canonicalUri}`,
    headers: {
      "Content-Type": contentType,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
  };
}

export async function uploadFileToR2(absFilePath, objectKey) {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error(
      "Konfigurasi Cloudflare R2 belum lengkap di .env (R2_ENDPOINT/R2_ACCOUNT_ID, R2_BUCKET, R2_PUBLIC_URL, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY)."
    );
  }
  if (!fs.existsSync(absFilePath) || !fs.statSync(absFilePath).isFile()) {
    throw new Error(`File tidak ditemukan: ${absFilePath}`);
  }

  const ext = path.extname(absFilePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const body = fs.readFileSync(absFilePath);
  const payloadHash = sha256Hex(body);

  const { url, headers } = signR2Put({
    ...cfg,
    objectKey,
    contentType,
    payloadHash,
  });

  const res = await fetch(url, {
    method: "PUT",
    headers,
    body,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`R2 upload gagal (${res.status}): ${errText}`);
  }

  const publicUrl = `${cfg.publicUrl}/${encodeKeyPath(objectKey)}`;
  return {
    media_key: objectKey,
    media_url: publicUrl,
    size_bytes: body.length,
    content_type: contentType,
  };
}

export async function uploadOutputToR2({ projectSlug, absPath }) {
  if (!fs.existsSync(absPath)) {
    throw new Error(`Path output tidak ditemukan: ${absPath}`);
  }

  const stat = fs.statSync(absPath);
  const expiresAt = new Date(
    Date.now() + RETENTION_DAYS * 24 * 60 * 60 * 1000
  ).toISOString();
  const safeSlug = sanitizeSegment(projectSlug || "general");

  if (stat.isFile()) {
    const fileName = sanitizeSegment(path.basename(absPath));
    const objectKey = `${safeSlug}/${fileName}`;
    const uploaded = await uploadFileToR2(absPath, objectKey);
    return {
      media_url: uploaded.media_url,
      media_urls: [uploaded.media_url],
      media_key: uploaded.media_key,
      media_expires_at: expiresAt,
      uploaded_count: 1,
    };
  }

  if (stat.isDirectory()) {
    const folderName = sanitizeSegment(path.basename(absPath));
    const entries = fs
      .readdirSync(absPath, { withFileTypes: true })
      .filter(
        (e) =>
          e.isFile() &&
          !e.name.startsWith(".") &&
          MEDIA_EXTENSIONS.has(path.extname(e.name).toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    if (!entries.length) {
      throw new Error(`Folder carousel kosong / tidak ada file media di: ${absPath}`);
    }

    const urls = [];
    for (const entry of entries) {
      const fileAbs = path.join(absPath, entry.name);
      const objectKey = `${safeSlug}/${folderName}/${sanitizeSegment(entry.name)}`;
      const uploaded = await uploadFileToR2(fileAbs, objectKey);
      urls.push(uploaded.media_url);
    }

    return {
      media_url: urls[0],
      media_urls: urls,
      media_key: `${safeSlug}/${folderName}`,
      media_expires_at: expiresAt,
      uploaded_count: urls.length,
    };
  }

  throw new Error(`Path bukan file atau folder valid: ${absPath}`);
}
