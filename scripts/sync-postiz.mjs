import { supaFetch } from "../shared/supabase/db.mjs";

const env = process.env;
if (!env.POSTIZ_API_KEY || !env.POSTIZ_API_URL) throw Error("Konfigurasi Postiz belum lengkap");
const items = await supaFetch("content_items?metadata->postiz=not.is.null&select=id,metadata,updated_at,status,posted_at,post_urls,scheduled_at");
const dates = items.flatMap(i => Object.values(i.metadata.postiz).filter(e => e?.post_id).map(e => Date.parse(e.date))).filter(Number.isFinite);
const day = 86400000;
const url = new URL(env.POSTIZ_API_URL.replace(/\/+$/, "") + "/posts");
url.searchParams.set("startDate", new Date(Math.min(Date.now(), ...dates) - 7*day).toISOString());
url.searchParams.set("endDate", new Date(Math.max(Date.now(), ...dates) + 90*day).toISOString());
const response = await fetch(url, {headers:{Authorization:env.POSTIZ_API_KEY}, redirect:"error", signal:AbortSignal.timeout(30000)});
if (!response.ok) throw Error("Postiz HTTP " + response.status);
const {posts} = await response.json();
const lookup = new Map(posts.map(p => [p.id,p]));
for (const item of items) {
  const entries = Object.entries(item.metadata.postiz);
  const now = new Date().toISOString();
  const patch = {};
  let matched = 0;
  for (const [channel,e] of entries) {
    const p = lookup.get(e?.post_id);
    if (!p || !e.integration_id || p.integration?.id !== e.integration_id) continue;
    matched++;
    const state = p.state.toUpperCase();
    e.status = state === "QUEUE" ? "scheduled" : state.toLowerCase();
    e.state = state;
    e.synced_at = now;
    if (Number.isFinite(Date.parse(p.publishDate))) e.date = p.publishDate;
    if (state === "PUBLISHED" && p.releaseURL && /^https?:\/\//i.test(p.releaseURL)) {
      item.post_urls[channel] = p.releaseURL;
      if (e.date) item.posted_at[channel] ??= e.date;
      if (["facebook","instagram","tiktok","threads","shopee_video"].includes(channel)) patch["posted_"+channel] = true;
    }
  }
  if (!matched) continue;
  if (matched === entries.length) {
    const queued = entries.filter(([,e])=>e.state === "QUEUE").map(([,e])=>e.date).filter(Boolean).sort();
    if (queued.length) Object.assign(patch,{status:"scheduled",scheduled_at:queued[0]});
    else if (entries.every(([key,e])=>e.state === "PUBLISHED" && item.posted_at[key])) patch.status = "posted";
    else if (entries.every(([,e])=>e.state === "ERROR")) patch.status = "failed";
  }
  const query = new URLSearchParams({id:"eq."+item.id,updated_at:"eq."+item.updated_at,select:"id"});
  const rows = await supaFetch("content_items?"+query,{method:"PATCH",prefer:"return=representation",
    body:{...patch,metadata:item.metadata,post_urls:item.post_urls,posted_at:item.posted_at,updated_at:now}});
  console.log({matched,updated:rows.length});
}
