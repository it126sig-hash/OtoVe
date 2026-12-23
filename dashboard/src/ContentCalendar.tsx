import { useState } from "react"
import type { ContentItem } from "./types"
import { channels, timeline } from "./timeline"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" })
const clock = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
const zone = clock.resolvedOptions().timeZone
const colors: Record<string,string> = {
  Generate: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Jadwal: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  Tayang: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
}

export function Delivery({item}: {item: ContentItem}) {
  const entries = channels(item)
  const sent = entries.filter(([,entry]) => entry.post_id).length
  return <div className="space-y-1 text-xs">
    <strong>Ke Postiz · {sent ? sent === entries.length ? "Sudah" : "Sebagian" : entries.length ? "Belum terkonfirmasi" : "Belum tercatat"}</strong>
    {entries.map(([name,entry]) => <div key={name} className="capitalize">
      {name} · {entry.state || entry.status || "Tidak diketahui"} {entry.post_id && "✓"}
      {entry.synced_at && <span className="block text-muted-foreground normal-case">Sinkron {dateFormat.format(new Date(entry.synced_at))} · {clock.format(new Date(entry.synced_at))}</span>}
    </div>)}
  </div>
}

export function Dates({item}: {item: ContentItem}) {
  const events = timeline(item)
  return <div className="space-y-1 text-xs">
    {!events.some(e => e.kind === "Generate") && <div>Generate —</div>}
    {events.map(({time,kind,channel}) => <div key={kind+channel} className="flex flex-wrap items-center gap-1">
      <span className={colors[kind]+" rounded px-1 capitalize"}>{kind} {channel}</span>
      <time dateTime={time.toISOString()}>{dateFormat.format(time)} · {clock.format(time)}</time>
    </div>)}
    {!events.some(e => e.kind !== "Generate") && <div>Post —</div>}
  </div>
}

export function ContentCalendar({items, open}: {items: ContentItem[]; open: (item: ContentItem) => void}) {
  const [month,setMonth] = useState(() => new Date())
  const y = month.getFullYear(), m = month.getMonth()
  const offset = (new Date(y,m,1).getDay()+6)%7
  const days = new Date(y,m+1,0).getDate()
  const events = items.flatMap(item => timeline(item).map(event => ({...event,item})))
    .filter(({time}) => time.getFullYear() === y && time.getMonth() === m)
    .sort((a,b) => +a.time - +b.time)
  return <section className="rounded-xl border bg-card p-3 space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="font-semibold" aria-live="polite">{month.toLocaleDateString("id-ID",{month:"long",year:"numeric"})}</h3>
      <div className="flex gap-1">
        <Button size="sm" variant="outline" aria-label="Bulan sebelumnya" onClick={()=>setMonth(new Date(y,m-1,1))}><ChevronLeft/></Button>
        <Button size="sm" variant="outline" onClick={()=>setMonth(new Date())}>Hari ini</Button>
        <Button size="sm" variant="outline" aria-label="Bulan berikutnya" onClick={()=>setMonth(new Date(y,m+1,1))}><ChevronRight/></Button>
      </div>
    </div>
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {Object.entries(colors).map(([kind,color])=><span key={kind} className={color+" rounded px-2 py-1"}>{kind}</span>)}
      {zone} · {events.length} aktivitas
    </div>
    {!events.length && <p className="text-sm text-muted-foreground">Tidak ada aktivitas bulan ini.</p>}
    <div className="grid gap-1 md:grid-cols-7">
      {["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(day=><div key={day} className="hidden md:block text-center text-xs text-muted-foreground">{day}</div>)}
      {Array.from({length:days},(_,i)=>{
        const day = i+1
        const date = new Date(y,m,day)
        const today = date.toDateString() === new Date().toDateString()
        const daily = events.filter(e=>e.time.getDate()===day)
        return <div key={day} style={i===0?{gridColumnStart:offset+1}:undefined}
          className={(!daily.length?"hidden md:block ":"")+(today?"border-primary ":"")+"max-md:!col-start-auto min-w-0 rounded-lg border p-1.5 md:min-h-28 space-y-1 text-xs"}>
          <strong className={today?"text-primary":""}><span className="md:hidden">{date.toLocaleDateString("id-ID",{weekday:"long"})}, </span>{day}</strong>
          {daily.map(({item,time,kind,channel})=><button key={item.id+kind+channel} onClick={()=>open(item)}
            className={colors[kind]+" block w-full cursor-pointer rounded p-1.5 text-left hover:ring-1 wrap-anywhere"}>
            <b className="capitalize">{clock.format(time)} · {kind} {channel}</b>
            <div className="line-clamp-2">{item.title}</div>
            <div className="truncate opacity-80">{item.project_slug}</div>
          </button>)}
        </div>
      })}
    </div>
  </section>
}
