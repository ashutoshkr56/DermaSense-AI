/**
 * PastAnalysisHistoryCard — Professional Patient Medical Timeline.
 *
 * Automatically loaded from database. Allows searching, filtering,
 * downloading clinical PDFs, deleting, comparing side-by-side with
 * the current report, and loading a past report into the active view.
 */

import { useState, useEffect, useCallback } from "react"
import {
  History,
  Search,
  Filter,
  Calendar,
  Eye,
  Download,
  ArrowLeftRight,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Sparkles,
  ArrowRight,
  Shield,
  BadgeAlert,
} from "lucide-react"

import Card from "../ui/Card.jsx"
import { fetchAnalysisHistory, deleteAnalysisRecord } from "../../lib/api.js"
import { cn } from "../../lib/cn.js"

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function getSeverityClasses(severity) {
  switch (severity) {
    case "Severe":
      return "bg-red-50 text-red-700 ring-red-200"
    case "Moderate":
      return "bg-amber-50 text-amber-700 ring-amber-200"
    case "Mild":
    default:
      return "bg-teal-50 text-teal-700 ring-teal-200"
  }
}

function getRiskClasses(risk) {
  switch (risk) {
    case "High":
      return "bg-red-100 text-red-800"
    case "Elevated":
    case "Moderate":
      return "bg-orange-100 text-orange-800"
    case "Low":
    default:
      return "bg-emerald-100 text-emerald-800"
  }
}

// ─── Component ─────────────────────────────────────────────────────────────────

export default function PastAnalysisHistoryCard({
  activeReport,
  onSelectReport,
  refreshTrigger,
}) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  // Filters state
  const [searchDisease, setSearchDisease] = useState("")
  const [filterSeverity, setFilterSeverity] = useState("All")
  const [filterDate, setFilterDate] = useState("")

  // Comparison state
  const [compareReport, setCompareReport] = useState(null)

  // ── Load history ─────────────────────────────────────────────────────────

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true)
      const data = await fetchAnalysisHistory({
        disease: searchDisease,
        severity: filterSeverity,
        date: filterDate,
      })
      setHistory(data)
    } catch (err) {
      setError(err.message || "Failed to load past skin analysis reports.")
    } finally {
      setLoading(false)
    }
  }, [searchDisease, filterSeverity, filterDate])

  useEffect(() => {
    loadHistory()
  }, [loadHistory, refreshTrigger])

  // ── Actions ──────────────────────────────────────────────────────────────

  const handleDelete = async (id, e) => {
    e.stopPropagation()
    if (!window.confirm("Are you sure you want to permanently delete this report from history? This cannot be undone.")) {
      return
    }

    try {
      setError(null)
      await deleteAnalysisRecord(id)
      setSuccess("Report permanently deleted.")
      loadHistory()
    } catch (err) {
      setError(err.message || "Failed to delete report.")
    }
  }

  const handleRestore = (item) => {
    // Write full raw report to sessionStorage and callback to parent to update active report
    sessionStorage.setItem("dermasense:result", JSON.stringify(item.rawReport))
    onSelectReport(item.rawReport)
    window.scrollTo({ top: 0, behavior: "smooth" })
    setSuccess("Loaded historical report into active analysis view.")
  }

  // ── Auto-dismiss messages ────────────────────────────────────────────────

  useEffect(() => {
    if (!success && !error) return
    const t = setTimeout(() => {
      setSuccess(null)
      setError(null)
    }, 4000)
    return () => clearTimeout(t)
  }, [success, error])

  return (
    <Card className="flex flex-col gap-6 relative overflow-hidden">
      {/* Background soft glow decoration */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-gradient-brand opacity-[0.03] blur-2xl" />

      {/* ── Card Header ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl2 bg-brand-50 text-brand-600">
            <History className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-h3">Past Health Records</h3>
            <p className="text-sm text-ink-muted">
              Timeline history of all skin scans and clinical evaluations
            </p>
          </div>
        </div>

        <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold text-ink-muted ring-1 ring-inset ring-surface-border">
          {history.length} {history.length === 1 ? "scan" : "scans"}
        </span>
      </div>

      {/* ── Filters Section ── */}
      <div className="grid gap-3 sm:grid-cols-3 rounded-xl3 bg-surface-soft p-4 ring-1 ring-inset ring-surface-border">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/80" />
          <input
            type="text"
            value={searchDisease}
            onChange={(e) => setSearchDisease(e.target.value)}
            placeholder="Search by disease…"
            className="w-full rounded-full border border-surface-border bg-white pl-10 pr-4 py-2 text-xs text-ink placeholder-ink-muted/50 transition focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-50"
          />
        </div>

        {/* Severity */}
        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/80" />
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="w-full appearance-none rounded-full border border-surface-border bg-white pl-10 pr-4 py-2 text-xs text-ink transition focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-50"
          >
            <option value="All">All Severities</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>
        </div>

        {/* Date */}
        <div className="relative">
          <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted/80" />
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="w-full rounded-full border border-surface-border bg-white pl-10 pr-4 py-2 text-xs text-ink transition focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-50"
          />
        </div>
      </div>

      {/* ── Toast Messages ── */}
      {(success || error) && (
        <div
          className={cn(
            "flex items-start gap-3 rounded-xl2 px-4 py-3 text-sm font-medium ring-1 ring-inset transition-all",
            success
              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
              : "bg-red-50 text-red-700 ring-red-200"
          )}
        >
          {success ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span className="flex-1">{success || error}</span>
          <button
            onClick={() => {
              setSuccess(null)
              setError(null)
            }}
            className="shrink-0 opacity-60 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ── Timeline list ── */}
      {loading && history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
          <p className="mt-4 text-sm text-ink-muted">Loading medical timeline...</p>
        </div>
      ) : history.length === 0 ? (
        <div
          id="past-records-empty"
          className="flex flex-col items-center justify-center gap-3 rounded-xl3 border-2 border-dashed border-surface-border bg-surface-soft py-14 text-center"
        >
          <History className="h-9 w-9 text-ink-muted/55" />
          <div className="max-w-md px-4">
            <p className="text-sm font-semibold text-ink">
              No previous skin analysis reports available
            </p>
            <p className="text-xs text-ink-muted mt-1 leading-relaxed">
              Start your first analysis to automatically build your medical health history and track timeline reports.
            </p>
          </div>
        </div>
      ) : (
        <div className="relative flex flex-col gap-6 pl-4 sm:pl-8 before:absolute before:bottom-0 before:left-8 before:top-4 before:w-0.5 before:bg-surface-border">
          {history.map((item) => {
            const isCurrent = activeReport && activeReport.prediction && activeReport.prediction.caseId === item.caseId

            return (
              <div key={item._id} className="relative group">
                {/* Timeline node dot */}
                <div
                  className={cn(
                    "absolute -left-12 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white ring-4 ring-white transition-all duration-300",
                    isCurrent
                      ? "bg-brand-500 text-white ring-brand-100 shadow-glow"
                      : "border border-surface-border text-ink-muted shadow-soft group-hover:border-brand-200"
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </div>

                {/* History Item Card */}
                <div
                  className={cn(
                    "flex flex-col gap-4 rounded-xl3 p-5 transition ring-1 ring-inset",
                    isCurrent
                      ? "bg-brand-50/30 ring-brand-200"
                      : "bg-surface-soft/40 hover:bg-surface-soft/80 ring-surface-border hover:ring-brand-100"
                  )}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    {/* Skin Image Thumbnail */}
                    <img
                      src={item.imageUrl}
                      alt={item.disease}
                      className="h-20 w-20 shrink-0 rounded-xl2 object-cover ring-1 ring-inset ring-surface-border shadow-soft"
                    />

                    <div className="min-w-0 flex-1 flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-bold text-ink leading-tight">
                          {item.disease}
                        </h4>
                        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                          {item.confidence.toFixed(1)}% confidence
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xxs font-bold ring-1 ring-inset",
                            getSeverityClasses(item.severity)
                          )}
                        >
                          {item.severity} Severity
                        </span>

                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xxs font-semibold",
                            getRiskClasses(item.riskLevel)
                          )}
                        >
                          {item.riskLevel} Risk
                        </span>

                        <span className="text-ink-muted">·</span>
                        <span className="text-ink-muted font-medium">
                          Report ID: {item.caseId}
                        </span>
                      </div>

                      <p className="text-xs text-ink-soft leading-relaxed line-clamp-2 mt-1">
                        {item.aiSummary}
                      </p>

                      <div className="text-xxs text-ink-muted mt-0.5 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Scanned on {formatDate(item.analysisDate)}
                      </div>
                    </div>
                  </div>

                  {/* Actions line */}
                  <div className="flex flex-wrap gap-2 border-t border-surface-border/60 pt-3">
                    <button
                      onClick={() => handleRestore(item)}
                      className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xxs font-bold text-ink shadow-soft transition hover:border-brand-200 hover:text-brand-700"
                    >
                      <Eye className="h-3 w-3" />
                      View Full Report
                    </button>

                    <a
                      href={item.downloadPdfUrl}
                      className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xxs font-bold text-ink shadow-soft transition hover:border-brand-200 hover:text-brand-700"
                    >
                      <Download className="h-3 w-3" />
                      Download PDF
                    </a>

                    <button
                      onClick={() => setCompareReport(item)}
                      className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xxs font-bold text-ink shadow-soft transition hover:border-amber-200 hover:text-amber-700"
                    >
                      <ArrowLeftRight className="h-3 w-3" />
                      Compare with Latest
                    </button>

                    <button
                      onClick={(e) => handleDelete(item._id, e)}
                      className="inline-flex items-center gap-1 rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-xxs font-bold text-red-600 shadow-soft transition hover:bg-red-100"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Comparison Modal ── */}
      {compareReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-4xl overflow-hidden rounded-xl3 bg-white border border-surface-border shadow-soft-lg animate-fade-up my-8">
            {/* Header */}
            <div className="flex items-center justify-between bg-surface-soft px-6 py-4 border-b border-surface-border">
              <div className="flex items-center gap-2.5">
                <ArrowLeftRight className="h-5 w-5 text-brand-600" />
                <h4 className="text-lg font-bold text-ink">Clinical Case Comparison</h4>
              </div>
              <button
                onClick={() => setCompareReport(null)}
                className="rounded-full p-1 text-ink-muted hover:bg-surface-border transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Split Screen Container */}
            <div className="grid gap-6 p-6 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-surface-border">
              {/* Left Column: Historical Report */}
              <div className="flex flex-col gap-4 pb-6 md:pb-0">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                  Historical Record ({formatDate(compareReport.analysisDate)})
                </span>

                <div className="flex items-center gap-4">
                  <img
                    src={compareReport.imageUrl}
                    alt={compareReport.disease}
                    className="h-16 w-16 rounded-xl2 object-cover ring-1 ring-surface-border"
                  />
                  <div>
                    <h5 className="text-base font-bold text-ink leading-tight">
                      {compareReport.disease}
                    </h5>
                    <p className="text-xs text-ink-muted mt-0.5">
                      Case {compareReport.caseId}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div className="rounded-xl2 bg-surface-soft p-3 text-center">
                    <span className="text-xxs font-semibold uppercase text-ink-muted">Confidence</span>
                    <p className="text-xl font-bold text-brand-600 mt-1">
                      {compareReport.confidence.toFixed(1)}%
                    </p>
                  </div>

                  <div className="rounded-xl2 bg-surface-soft p-3 text-center">
                    <span className="text-xxs font-semibold uppercase text-ink-muted">Severity</span>
                    <p
                      className={cn(
                        "text-xl font-bold mt-1",
                        compareReport.severity === "Severe"
                          ? "text-red-600"
                          : compareReport.severity === "Moderate"
                            ? "text-amber-600"
                            : "text-teal-600"
                      )}
                    >
                      {compareReport.severity}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl2 border border-surface-border p-4 bg-surface-soft/40 flex flex-col gap-2 mt-1">
                  <span className="text-xxs font-bold text-ink-muted uppercase">Clinical Assessment</span>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                    <Shield className="h-3.5 w-3.5 text-brand-500" />
                    Risk Level: {compareReport.riskLevel}
                  </div>
                  <p className="text-xs text-ink-soft leading-relaxed mt-1">
                    {compareReport.aiSummary}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xxs font-bold text-ink-muted uppercase">Recommended Actions</span>
                  <ul className="flex flex-col gap-1.5">
                    {compareReport.recommendations.map((action, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-ink-soft">
                        <ArrowRight className="h-3.5 w-3.5 text-brand-500 mt-0.5 shrink-0" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Latest/Current Report */}
              <div className="flex flex-col gap-4 pt-6 md:pt-0 md:pl-6">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-600">
                  Latest Scan (Current View)
                </span>

                {activeReport && activeReport.prediction ? (
                  <>
                    <div className="flex items-center gap-4">
                      {/* For the current session report, we default to the explainability original image or fall back */}
                      <img
                        src={
                          activeReport.explainability?.originalImage ||
                          "/lesion-original.png"
                        }
                        alt={activeReport.prediction.disease}
                        className="h-16 w-16 rounded-xl2 object-cover ring-1 ring-surface-border"
                      />
                      <div>
                        <h5 className="text-base font-bold text-ink leading-tight">
                          {activeReport.prediction.disease}
                        </h5>
                        <p className="text-xs text-ink-muted mt-0.5">
                          Case {activeReport.prediction.caseId}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div className="rounded-xl2 bg-surface-soft p-3 text-center">
                        <span className="text-xxs font-semibold uppercase text-ink-muted">Confidence</span>
                        <p className="text-xl font-bold text-brand-600 mt-1">
                          {activeReport.prediction.confidence.toFixed(1)}%
                        </p>
                      </div>

                      <div className="rounded-xl2 bg-surface-soft p-3 text-center">
                        <span className="text-xxs font-semibold uppercase text-ink-muted">Severity</span>
                        <p
                          className={cn(
                            "text-xl font-bold mt-1",
                            activeReport.recommendation?.level === "red"
                              ? "text-red-600"
                              : activeReport.recommendation?.level === "orange" || activeReport.recommendation?.level === "yellow"
                                ? "text-amber-600"
                                : "text-teal-600"
                          )}
                        >
                          {activeReport.recommendation?.level === "red"
                            ? "Severe"
                            : activeReport.recommendation?.level === "orange" || activeReport.recommendation?.level === "yellow"
                              ? "Moderate"
                              : "Mild"}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl2 border border-surface-border p-4 bg-surface-soft/40 flex flex-col gap-2 mt-1">
                      <span className="text-xxs font-bold text-ink-muted uppercase">Clinical Assessment</span>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                        <BadgeAlert className="h-3.5 w-3.5 text-brand-500" />
                        Risk Level: {activeReport.risk?.level}
                      </div>
                      <p className="text-xs text-ink-soft leading-relaxed mt-1">
                        {activeReport.risk?.summary}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-xxs font-bold text-ink-muted uppercase">Recommended Actions</span>
                      <ul className="flex flex-col gap-1.5">
                        {activeReport.recommendation?.actions?.map((action, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-xs text-ink-soft">
                            <ArrowRight className="h-3.5 w-3.5 text-brand-500 mt-0.5 shrink-0" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <p className="text-sm text-ink-muted">
                      No active scan report loaded to compare against.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end bg-surface-soft px-6 py-4 border-t border-surface-border">
              <button
                onClick={() => setCompareReport(null)}
                className="rounded-full bg-gradient-brand px-6 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
