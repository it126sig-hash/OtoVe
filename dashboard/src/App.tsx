import { useCallback, useEffect, useMemo, useState } from "react"
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Moon,
  RefreshCw,
  Save,
  Search,
  Send,
  Sun,
  XCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type {
  ContentItem,
  ContentStatus,
  ContentType,
  LocalOutput,
  OverviewResponse,
} from "@/types"

const STATUS_META: Record<
  ContentStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info" }
> = {
  idea: { label: "Ide / Riset", variant: "secondary" },
  rewritten: { label: "Sudah Rewrite", variant: "info" },
  generating: { label: "Sedang Generate", variant: "warning" },
  generated: { label: "Siap Post", variant: "success" },
  scheduled: { label: "Terjadwal", variant: "info" },
  posted: { label: "Sudah Post", variant: "default" },
  failed: { label: "Gagal", variant: "destructive" },
}

const PLATFORM_LABELS: Record<string, string> = {
  tiktok: "TikTok",
  shopee_video: "Shopee",
  instagram: "Instagram",
  threads: "Threads",
}

const PLATFORM_FIELD_MAP: Record<
  string,
  keyof Pick<ContentItem, "posted_tiktok" | "posted_shopee_video" | "posted_instagram" | "posted_threads">
> = {
  tiktok: "posted_tiktok",
  shopee_video: "posted_shopee_video",
  instagram: "posted_instagram",
  threads: "posted_threads",
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return "-"
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso))
}

function formatBytes(bytes?: number) {
  if (!bytes) return "-"
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function isVideoPath(filePath: string) {
  return /\.(mp4|webm|mov)$/i.test(filePath)
}

function isImagePath(filePath: string) {
  return /\.(png|jpe?g|webp|gif)$/i.test(filePath)
}

function ContentTypeIcon({ type }: { type: ContentType }) {
  if (type === "video") return <Film className="size-3.5 text-muted-foreground" />
  if (type === "carousel") return <Layers className="size-3.5 text-muted-foreground" />
  return <ImageIcon className="size-3.5 text-muted-foreground" />
}

export function App() {
  const [data, setData] = useState<OverviewResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeItem, setActiveItem] = useState<ContentItem | null>(null)
  const [captionDraft, setCaptionDraft] = useState("")
  const [copiedCaption, setCopiedCaption] = useState(false)
  const [previewPath, setPreviewPath] = useState<string | null>(null)
  const [savingId, setSavingId] = useState<string | null>(null)
  const [dark, setDark] = useState(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  )

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  const fetchOverview = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/overview")
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`)
      setData(json)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOverview()
  }, [fetchOverview])

  useEffect(() => {
    setCaptionDraft(activeItem?.caption || "")
    setCopiedCaption(false)
  }, [activeItem?.id, activeItem?.caption])

  const projectMap = useMemo(() => {
    const map = new Map<string, (typeof data extends null ? never : NonNullable<typeof data>["projects"][number])>()
    for (const p of data?.projects || []) map.set(p.slug, p)
    return map
  }, [data])

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return (data?.contentItems || []).filter((item) => {
      if (selectedProject !== "all" && item.project_slug !== selectedProject) return false
      if (selectedStatus !== "all" && item.status !== selectedStatus) return false
      if (selectedType !== "all" && item.content_type !== selectedType) return false
      if (q) {
        const hay = `${item.title} ${item.pattern_tag || ""} ${item.project_slug}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [data, selectedProject, selectedStatus, selectedType, searchQuery])

  const filteredLogs = useMemo(() => {
    return (data?.jobLogs || []).filter(
      (log) => selectedProject === "all" || log.project_slug === selectedProject
    )
  }, [data, selectedProject])

  const filteredOutputs = useMemo(() => {
    return (data?.localOutputs || []).filter(
      (out) => selectedProject === "all" || out.project_slug === selectedProject
    )
  }, [data, selectedProject])

  const stats = useMemo(() => {
    const items = data?.contentItems || []
    const total = items.length
    const generated = items.filter((i) => i.is_generated).length
    const posted = items.filter(
      (i) =>
        i.status === "posted" ||
        i.posted_tiktok ||
        i.posted_shopee_video ||
        i.posted_instagram ||
        i.posted_threads
    ).length
    const pending = items.filter((i) => !i.is_generated && i.status !== "failed").length
    return { total, generated, posted, pending }
  }, [data])

  const updateItemField = async (
    item: ContentItem,
    patch: Partial<
      Pick<
        ContentItem,
        | "status"
        | "caption"
        | "posted_tiktok"
        | "posted_shopee_video"
        | "posted_instagram"
        | "posted_threads"
      >
    >
  ) => {
    setSavingId(item.id)
    try {
      const res = await fetch(`/api/content/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || "Gagal update")
      if (json.item) {
        const updated: ContentItem = { ...item, ...json.item }
        setData((prev) =>
          prev
            ? {
                ...prev,
                contentItems: prev.contentItems.map((c) => (c.id === item.id ? updated : c)),
              }
            : prev
        )
        if (activeItem?.id === item.id) setActiveItem(updated)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
              Content Production Dashboard
            </h1>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Pantau ide, rewrite, hasil generate, dan status posting per project
              {data?.fetchedAt ? ` · Sinkron ${formatDate(data.fetchedAt)}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={fetchOverview} disabled={loading}>
              <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="outline" size="icon" onClick={toggleDark} aria-label="Ubah tema">
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
        {error && (
          <Card className="border-destructive/40 bg-destructive/5 py-3">
            <CardContent className="flex items-center justify-between gap-3 text-sm text-destructive">
              <span>Gagal memuat data: {error}</span>
              <Button size="sm" variant="outline" onClick={fetchOverview}>
                Coba lagi
              </Button>
            </CardContent>
          </Card>
        )}

        {/* KPI Summary */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card className="py-4">
            <CardHeader className="pb-1">
              <CardDescription>Total Konten</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{stats.total}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-xs">
              Dari {data?.projects.length || 0} project aktif
            </CardContent>
          </Card>

          <Card className="py-4">
            <CardHeader className="pb-1">
              <CardDescription>Sudah Digenerate</CardDescription>
              <CardTitle className="text-2xl tabular-nums text-emerald-600 dark:text-emerald-400">
                {stats.generated}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-xs">
              Media siap upload / jadwal
            </CardContent>
          </Card>

          <Card className="py-4">
            <CardHeader className="pb-1">
              <CardDescription>Sudah Diposting</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{stats.posted}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-xs">
              Minimal 1 platform terposting
            </CardContent>
          </Card>

          <Card className="py-4">
            <CardHeader className="pb-1">
              <CardDescription>Belum Digenerate</CardDescription>
              <CardTitle className="text-2xl tabular-nums text-amber-600 dark:text-amber-400">
                {stats.pending}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-xs">
              Tahap ide / rewrite / proses
            </CardContent>
          </Card>
        </section>

        {/* Project Cards */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Ringkasan per Project
            </h2>
            {selectedProject !== "all" && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedProject("all")}>
                Tampilkan semua project
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(data?.projects || []).map((project) => {
              const items = (data?.contentItems || []).filter(
                (i) => i.project_slug === project.slug
              )
              const genCount = items.filter((i) => i.is_generated).length
              const postCount = items.filter(
                (i) =>
                  i.status === "posted" ||
                  i.posted_tiktok ||
                  i.posted_shopee_video ||
                  i.posted_instagram ||
                  i.posted_threads
              ).length
              const isSelected = selectedProject === project.slug
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() =>
                    setSelectedProject((prev) => (prev === project.slug ? "all" : project.slug))
                  }
                  className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-accent/50 ring-1 ring-primary"
                      : "bg-card hover:bg-accent/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm">{project.name}</div>
                      <div className="text-muted-foreground text-xs font-mono">
                        {project.folder_path}
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-[11px]">
                      {project.category}
                    </Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>
                      <strong className="text-foreground tabular-nums">{items.length}</strong> konten
                    </span>
                    <span>
                      <strong className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {genCount}
                      </strong>{" "}
                      generated
                    </span>
                    <span>
                      <strong className="text-foreground tabular-nums">{postCount}</strong> posted
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* Main Content Tabs */}
        <Tabs defaultValue="pipeline">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList>
              <TabsTrigger value="pipeline">
                Pipeline Konten ({filteredItems.length})
              </TabsTrigger>
              <TabsTrigger value="outputs">
                File Output Lokal ({filteredOutputs.length})
              </TabsTrigger>
              <TabsTrigger value="logs">
                Log Aktivitas ({filteredLogs.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="pipeline" className="flex flex-col gap-3">
            {/* Filters */}
            <Card className="py-3">
              <CardContent className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="text-muted-foreground absolute top-2.5 left-2.5 size-4" />
                  <Input
                    placeholder="Cari judul konten atau pattern tag..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger className="w-[190px]">
                    <SelectValue placeholder="Semua Project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Project</SelectItem>
                    {(data?.projects || []).map((p) => (
                      <SelectItem key={p.slug} value={p.slug}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Semua Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    {Object.entries(STATUS_META).map(([key, meta]) => (
                      <SelectItem key={key} value={key}>
                        {meta.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-[130px]">
                    <SelectValue placeholder="Semua Tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Tipe</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="image">Image</SelectItem>
                    <SelectItem value="carousel">Carousel</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Pipeline Table */}
            <Card className="py-0 overflow-hidden">
              <div
                tabIndex={0}
                role="region"
                aria-label="Daftar konten dan status pipeline"
                className="table-wrapper responsive-table"
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Konten</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Caption</TableHead>
                      <TableHead>Progres</TableHead>
                      <TableHead>Platform Post</TableHead>
                      <TableHead>Dibuat</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading && !data ? (
                      <TableRow>
                        <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                          Memuat data dari Supabase...
                        </TableCell>
                      </TableRow>
                    ) : filteredItems.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                          Belum ada konten yang cocok dengan filter.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredItems.map((item) => {
                        const meta = STATUS_META[item.status] || {
                          label: item.status,
                          variant: "outline" as const,
                        }
                        const project = projectMap.get(item.project_slug)
                        const platforms = project?.platforms || [
                          "tiktok",
                          "instagram",
                          "threads",
                        ]
                        return (
                          <TableRow
                            key={item.id}
                            className="cursor-pointer"
                            onClick={() => setActiveItem(item)}
                          >
                            <TableCell data-label="Konten" className="max-w-[340px]">
                              <div className="flex flex-col gap-1">
                                <span className="font-medium leading-snug line-clamp-2">
                                  {item.title}
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                                  <Badge variant="outline" className="text-[11px] font-normal">
                                    {project?.name || item.project_slug}
                                  </Badge>
                                  {item.pattern_tag && (
                                    <span className="font-mono text-[11px]">
                                      #{item.pattern_tag}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell data-label="Tipe">
                              <span className="inline-flex items-center gap-1.5 text-xs capitalize">
                                <ContentTypeIcon type={item.content_type} />
                                {item.content_type}
                              </span>
                            </TableCell>
                            <TableCell data-label="Status">
                              <Badge variant={meta.variant}>{meta.label}</Badge>
                            </TableCell>
                            <TableCell data-label="Caption" className="max-w-[260px]">
                              {item.caption ? (
                                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                                  {item.caption}
                                </p>
                              ) : (
                                <span className="text-xs italic text-muted-foreground/70">
                                  Belum ada caption
                                </span>
                              )}
                            </TableCell>
                            <TableCell data-label="Progres">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                <Badge
                                  variant={item.is_rewritten ? "info" : "outline"}
                                  className="text-[11px]"
                                >
                                  {item.is_rewritten ? "Rewrite ✓" : "Rewrite -"}
                                </Badge>
                                <Badge
                                  variant={item.is_generated ? "success" : "outline"}
                                  className="text-[11px]"
                                >
                                  {item.is_generated
                                    ? item.output_file_exists
                                      ? "File Ada ✓"
                                      : "Generated ✓"
                                    : "Belum Render"}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell data-label="Platform">
                              <div className="flex flex-wrap gap-1">
                                {platforms.map((plat) => {
                                  const field = PLATFORM_FIELD_MAP[plat]
                                  const isPosted = field ? item[field] : false
                                  return (
                                    <Badge
                                      key={plat}
                                      variant={isPosted ? "success" : "outline"}
                                      className="text-[10px] px-1.5"
                                    >
                                      {PLATFORM_LABELS[plat] || plat}
                                      {isPosted ? " ✓" : ""}
                                    </Badge>
                                  )
                                })}
                              </div>
                            </TableCell>
                            <TableCell data-label="Dibuat" className="text-xs text-muted-foreground whitespace-nowrap">
                              {formatDate(item.created_at)}
                            </TableCell>
                            <TableCell data-label="Aksi" className="text-right">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setActiveItem(item)
                                }}
                              >
                                Detail
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="outputs">
            <Card className="py-0 overflow-hidden">
              <div
                tabIndex={0}
                role="region"
                aria-label="Daftar file output lokal"
                className="table-wrapper responsive-table"
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File / Folder</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Ukuran</TableHead>
                      <TableHead>Diubah</TableHead>
                      <TableHead className="text-right">Preview</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOutputs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                          Belum ada file di folder output/.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredOutputs.map((out: LocalOutput) => (
                        <TableRow key={out.rel_path}>
                          <TableCell data-label="File / Folder">
                            <div className="flex flex-col gap-1">
                              <span className="font-mono text-xs font-medium break-all">
                                {out.is_dir ? `📁 ${out.name}` : out.name}
                              </span>
                              {out.is_dir && out.files && (
                                <span className="text-muted-foreground text-xs">
                                  {out.files.length} file di dalam folder
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell data-label="Project">
                            <Badge variant="outline" className="text-xs">
                              {projectMap.get(out.project_slug)?.name || out.project_slug}
                            </Badge>
                          </TableCell>
                          <TableCell data-label="Ukuran" className="text-xs text-muted-foreground tabular-nums">
                            {out.is_dir ? "-" : formatBytes(out.size_bytes)}
                          </TableCell>
                          <TableCell data-label="Diubah" className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDate(out.modified_at)}
                          </TableCell>
                          <TableCell data-label="Preview" className="text-right">
                            {!out.is_dir && (isVideoPath(out.rel_path) || isImagePath(out.rel_path)) ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setPreviewPath(out.rel_path)}
                              >
                                Lihat
                              </Button>
                            ) : out.is_dir && out.files?.length ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setPreviewPath(out.files![0].rel_path)}
                              >
                                Slide 1
                              </Button>
                            ) : (
                              <span className="text-xs text-muted-foreground">-</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="logs">
            <Card className="py-0 overflow-hidden">
              <div
                tabIndex={0}
                role="region"
                aria-label="Log aktivitas agent dan n8n"
                className="table-wrapper responsive-table"
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Waktu</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Actor</TableHead>
                      <TableHead>Aksi</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Pesan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                          Belum ada log aktivitas.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell data-label="Waktu" className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDate(log.created_at)}
                          </TableCell>
                          <TableCell data-label="Project">
                            <Badge variant="outline" className="text-xs">
                              {projectMap.get(log.project_slug)?.name || log.project_slug}
                            </Badge>
                          </TableCell>
                          <TableCell data-label="Actor">
                            <Badge variant="secondary" className="text-xs font-mono">
                              {log.actor}
                            </Badge>
                          </TableCell>
                          <TableCell data-label="Aksi" className="font-mono text-xs">
                            {log.action}
                          </TableCell>
                          <TableCell data-label="Status">
                            <Badge
                              variant={
                                log.status === "success"
                                  ? "success"
                                  : log.status === "failed"
                                  ? "destructive"
                                  : "warning"
                              }
                            >
                              {log.status === "success" && <CheckCircle2 className="size-3" />}
                              {log.status === "failed" && <XCircle className="size-3" />}
                              {log.status === "started" && <Clock className="size-3" />}
                              {log.status}
                            </Badge>
                          </TableCell>
                          <TableCell data-label="Pesan" className="text-xs max-w-[320px] truncate">
                            {log.message || "-"}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Content Detail Dialog */}
      <Dialog open={Boolean(activeItem)} onOpenChange={(open) => !open && setActiveItem(null)}>
        <DialogContent>
          {activeItem && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">
                    {projectMap.get(activeItem.project_slug)?.name || activeItem.project_slug}
                  </Badge>
                  <Badge variant={STATUS_META[activeItem.status]?.variant || "outline"}>
                    {STATUS_META[activeItem.status]?.label || activeItem.status}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {activeItem.content_type}
                  </Badge>
                </div>
                <DialogTitle className="mt-1">{activeItem.title}</DialogTitle>
                <DialogDescription>
                  Dibuat {formatDate(activeItem.created_at)}
                  {activeItem.pattern_tag ? ` · Pola: ${activeItem.pattern_tag}` : ""}
                </DialogDescription>
              </DialogHeader>

              {activeItem.output_rel_path && activeItem.output_file_exists && (
                <div className="overflow-hidden rounded-lg border bg-black/90">
                  {isVideoPath(activeItem.output_rel_path) ? (
                    <video
                      controls
                      preload="metadata"
                      className="mx-auto max-h-[340px] w-full object-contain"
                      src={`/api/media?path=${encodeURIComponent(activeItem.output_rel_path)}`}
                    />
                  ) : isImagePath(activeItem.output_rel_path) ? (
                    <img
                      alt={activeItem.title}
                      className="mx-auto max-h-[340px] w-full object-contain"
                      src={`/api/media?path=${encodeURIComponent(activeItem.output_rel_path)}`}
                    />
                  ) : null}
                </div>
              )}

              {/* Quick Status & Platform Controls */}
              <div className="flex flex-col gap-2.5 rounded-lg border bg-muted/30 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Status Pipeline
                  </span>
                  <Select
                    value={activeItem.status}
                    disabled={savingId === activeItem.id}
                    onValueChange={(val) =>
                      updateItemField(activeItem, { status: val as ContentStatus })
                    }
                  >
                    <SelectTrigger className="h-8 w-[170px] text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(STATUS_META).map(([key, meta]) => (
                        <SelectItem key={key} value={key}>
                          {meta.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Tandai Sudah Post
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      projectMap.get(activeItem.project_slug)?.platforms || [
                        "tiktok",
                        "instagram",
                        "threads",
                      ]
                    ).map((plat) => {
                      const field = PLATFORM_FIELD_MAP[plat]
                      if (!field) return null
                      const checked = activeItem[field]
                      return (
                        <Button
                          key={plat}
                          size="sm"
                          variant={checked ? "default" : "outline"}
                          disabled={savingId === activeItem.id}
                          onClick={() => updateItemField(activeItem, { [field]: !checked })}
                          className="h-7 text-xs"
                        >
                          <Send className="size-3" />
                          {PLATFORM_LABELS[plat] || plat}
                          {checked ? " ✓" : ""}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm">
                {activeItem.output_rel_path && (
                  <div className="flex items-start gap-2 rounded-md border p-2.5 text-xs">
                    <FolderOpen className="size-4 shrink-0 text-muted-foreground mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <div className="font-medium">File Output</div>
                      <div className="font-mono text-muted-foreground break-all">
                        {activeItem.output_rel_path}
                      </div>
                    </div>
                  </div>
                )}

                {activeItem.script && (
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <FileText className="size-3.5" /> Naskah / Script
                    </div>
                    <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-md border bg-muted/40 p-3 text-xs leading-relaxed">
                      {activeItem.script}
                    </pre>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="caption-editor"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Caption
                    </label>
                    <div className="flex items-center gap-1.5">
                      {captionDraft && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-xs"
                          onClick={async () => {
                            await navigator.clipboard.writeText(captionDraft)
                            setCopiedCaption(true)
                            setTimeout(() => setCopiedCaption(false), 1800)
                          }}
                        >
                          <Copy className="size-3" />
                          {copiedCaption ? "Tersalin" : "Salin"}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 px-2.5 text-xs"
                        disabled={
                          savingId === activeItem.id ||
                          captionDraft === (activeItem.caption || "")
                        }
                        onClick={() =>
                          updateItemField(activeItem, { caption: captionDraft })
                        }
                      >
                        <Save className="size-3" />
                        Simpan Caption
                      </Button>
                    </div>
                  </div>
                  <textarea
                    id="caption-editor"
                    rows={3}
                    value={captionDraft}
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    placeholder="Tulis caption santai & baiting (minim emoji)..."
                    className="border-input bg-background placeholder:text-muted-foreground w-full rounded-md border px-3 py-2 text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                {activeItem.hashtags && activeItem.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {activeItem.hashtags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs font-normal">
                        {tag.startsWith("#") ? tag : `#${tag}`}
                      </Badge>
                    ))}
                  </div>
                )}

                {activeItem.research_notes && (
                  <div className="flex flex-col gap-1">
                    <div className="text-xs font-medium text-muted-foreground">Catatan Riset</div>
                    <p className="text-xs text-muted-foreground whitespace-pre-wrap">
                      {activeItem.research_notes}
                    </p>
                  </div>
                )}

                {(activeItem.affiliate_url || activeItem.research_source_url) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeItem.affiliate_url && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={activeItem.affiliate_url} target="_blank" rel="noreferrer">
                          <ExternalLink className="size-3.5" /> Link Affiliate
                        </a>
                      </Button>
                    )}
                    {activeItem.research_source_url && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={activeItem.research_source_url} target="_blank" rel="noreferrer">
                          <ExternalLink className="size-3.5" /> Sumber Riset
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Local Output Quick Preview Dialog */}
      <Dialog open={Boolean(previewPath)} onOpenChange={(open) => !open && setPreviewPath(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-mono text-sm break-all">{previewPath}</DialogTitle>
          </DialogHeader>
          {previewPath && (
            <div className="overflow-hidden rounded-lg border bg-black/90">
              {isVideoPath(previewPath) ? (
                <video
                  controls
                  autoPlay
                  className="mx-auto max-h-[420px] w-full object-contain"
                  src={`/api/media?path=${encodeURIComponent(previewPath)}`}
                />
              ) : (
                <img
                  alt={previewPath}
                  className="mx-auto max-h-[420px] w-full object-contain"
                  src={`/api/media?path=${encodeURIComponent(previewPath)}`}
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
