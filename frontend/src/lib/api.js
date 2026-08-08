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
