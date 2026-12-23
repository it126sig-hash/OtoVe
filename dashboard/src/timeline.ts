import type { ContentItem } from "./types.ts"

type Channel = { state?: string; synced_at?: string; status?: string; post_id?: string; date?: string }
export function channels(item: ContentItem) {
  const data = item.metadata?.postiz
  if (!data || typeof data !== "object") return []
  return Object.entries(data as Record<string, Channel>).filter(([, value]) => value && typeof value === "object")
}

export function timeline(item: ContentItem) {
  const events: { time: Date; kind: string; channel: string }[] = []
  function add(date: string | null | undefined, kind: string, channel = "") {
    if (date && Number.isFinite(Date.parse(date))) events.push({ time: new Date(date), kind, channel })
  }
  add(item.generated_at, "Generate")
  const posted = item.posted_at ?? {}
  for (const [channel, date] of Object.entries(posted)) add(date, "Tayang", channel)
  for (const [channel, entry] of channels(item)) {
    if (entry.status === "scheduled" && !posted[channel]) add(entry.date || item.scheduled_at, "Jadwal", channel)
  }
  if (!events.some(e => e.kind !== "Generate") && item.status !== "posted") add(item.scheduled_at, "Jadwal")
  return events.sort((a,b) => +a.time - +b.time)
}
