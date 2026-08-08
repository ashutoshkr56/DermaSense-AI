/**
 * Single integration point for the AI backend.
 *
 * Posts the image to the FastAPI backend and returns the structured
 * AnalyzeResponse. The returned shape is identical to the mock data,
 * so no component code needs to change.
 *
 * Configure the base URL via the VITE_API_URL environment variable
 * (set in frontend/.env — defaults to http://localhost:8000).
 */

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000"

export async function analyzeSkinImage(file, { signal } = {}) {
  const body = new FormData()
  body.append("file", file)

  const res = await fetch(`${API_BASE}/api/v1/analyze`, {
    method: "POST",
    body,
    signal,
  })

  if (!res.ok) {
    let detail = `Analysis failed (HTTP ${res.status})`
    try {
      const err = await res.json()
      if (err.detail) detail = err.detail
    } catch {
      /* ignore parse error */
    }
    throw new Error(detail)
  }

  return res.json() // → { success, request_id, model, timestamp, data }
}

// ─── Analysis History & Past Health Records API ───────────────────────────────
//
// Communicates with the Node.js Express server on VITE_RECORDS_API_URL
// (defaults to http://localhost:3001).

const RECORDS_BASE =
  import.meta.env.VITE_RECORDS_API_URL ?? "http://localhost:3001"

/**
 * Save a newly completed AI analysis report automatically to MongoDB.
 * Uploads both the original skin image file and the report JSON metadata.
 */
export async function saveAnalysisReport(imageFile, reportData) {
  const body = new FormData()
  body.append("file", imageFile)
  body.append("report", JSON.stringify(reportData))

  const res = await fetch(`${RECORDS_BASE}/health-records/analysis`, {
    method: "POST",
    body,
  })

  if (!res.ok) {
    const json = await res.json().catch(() => ({}))
    throw new Error(json?.error ?? `Automatic save failed (HTTP ${res.status})`)
  }

  return res.json()
}

/**
 * Fetch all past skin analysis reports history, with search/filter parameters.
 * Resolves GridFS fileIds into absolute image stream and PDF report stream URLs.
 */
export async function fetchAnalysisHistory(filters = {}) {
  const params = new URLSearchParams()
  if (filters.disease) params.append("disease", filters.disease)
  if (filters.severity && filters.severity !== "All") params.append("severity", filters.severity)
  if (filters.date) params.append("date", filters.date)

  const res = await fetch(`${RECORDS_BASE}/health-records/analysis?${params.toString()}`)
  if (!res.ok) throw new Error(`Fetch analysis history failed (HTTP ${res.status})`)
  const json = await res.json()
  if (!json.history) return []

  return json.history.map((item) => {
    const fileUrl = `${RECORDS_BASE}/health-records/analysis/${item._id}/image`
    const pdfUrl = `${RECORDS_BASE}/health-records/analysis/${item._id}/pdf`
    return {
      ...item,
      imageUrl: fileUrl,
      pdfReportUrl: pdfUrl,
      downloadPdfUrl: `${pdfUrl}?dl=1`,
    }
  })
}

/**
 * Delete a past skin analysis report from history (removes GridFS files & DB doc).
 */
export async function deleteAnalysisRecord(id) {
  const res = await fetch(
    `${RECORDS_BASE}/health-records/analysis/${encodeURIComponent(id)}`,
    { method: "DELETE" }
  )
  if (!res.ok) {
    const json = await res.json().catch(() => ({}))
    throw new Error(json?.error ?? `Delete failed (HTTP ${res.status})`)
  }
}
