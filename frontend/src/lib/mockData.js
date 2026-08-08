/**
 * Mock data for the Detection experience.
 *
 * The `MOCK_API_RESPONSE` object is shaped to mirror EXACTLY what a future
 * FastAPI backend (serving the trained PyTorch model) will return from a
 * `POST /api/v1/analyze` endpoint. When the real backend is wired up, only
 * `src/lib/api.js` needs to change — every consuming component reads from the
 * same `data` schema, so no UI code has to be touched.
 *
 * Example FastAPI handler this mirrors:
 *
 *   @app.post("/api/v1/analyze", response_model=AnalyzeResponse)
 *   async def analyze(file: UploadFile):
 *       result = model.predict(file)
 *       return AnalyzeResponse(success=True, data=result, ...)
 */

export const ANALYSIS_STEPS = [
  { key: "analyze", label: "Analyzing Image" },
  { key: "extract", label: "Extracting Features" },
  { key: "model", label: "Running AI Model" },
  { key: "risk", label: "Calculating Clinical Risk" },
  { key: "recommend", label: "Generating Recommendation" },
]

/**
 * Full API envelope — matches the FastAPI `AnalyzeResponse` schema.
 * The renderable report lives under `data`.
 */
export const MOCK_API_RESPONSE = {
  success: true,
  request_id: "DS-2026-08-07-0421",
  model: {
    name: "DermaSense",
    version: "v4.2",
    architecture: "EfficientNet-B4 (CNN)",
    inference_ms: 842,
  },
  timestamp: "2026-08-07T10:24:00Z",
  data: {
    // — Prediction —
    prediction: {
      disease: "Benign Melanocytic Nevus",
      shortName: "Melanocytic Nevus",
      confidence: 94.2, // percent
      modelVersion: "DermaSense v4.2",
      scannedAt: "Aug 7, 2026 · 10:24 AM",
      caseId: "DS-2026-08-07-0421",
    },

    // — Clinical Risk —
    risk: {
      score: 18, // 0–100, lower is safer
      level: "Low", // Low | Moderate | Elevated | High
      summary: "Features are consistent with a benign lesion.",
    },

    // — Severity Analysis (animated bars, 0–100) —
    severity: [
      { key: "lesion-size", label: "Lesion Size", value: 32, note: "≈ 4.1 mm diameter" },
      { key: "color-irregularity", label: "Color Irregularity", value: 24, note: "Uniform pigmentation" },
      { key: "boundary-irregularity", label: "Boundary Irregularity", value: 21, note: "Well-defined borders" },
      { key: "texture-analysis", label: "Texture Analysis", value: 38, note: "Smooth surface pattern" },
      { key: "heatmap-focus", label: "Heatmap Focus", value: 72, note: "Model attention centered" },
    ],

    // — Explainable AI —
    explainability: {
      originalImage: "/lesion-original.png",
      heatmapImage: "/lesion-heatmap.png",
      method: "Grad-CAM",
      focus: "Central lesion region",
      caption:
        "The model concentrated on the pigmented core of the lesion, with attention decaying toward the well-defined boundary — consistent with a benign nevus.",
    },

    // — Recommendation (color-coded alert level) —
    recommendation: {
      level: "green", // green | yellow | orange | red
      title: "No Urgent Concern Detected",
      message:
        "The analysis indicates a benign lesion with high confidence. Continue routine self-checks and monitor for any changes.",
      actions: [
        "Perform monthly self-examinations using the ABCDE method.",
        "Photograph the lesion every 3 months to track changes.",
        "Schedule a routine annual dermatology review.",
      ],
    },
  },
}

/**
 * Convenience alias to the renderable report body. Components import this and
 * stay agnostic to the envelope. When the real API lands, `api.js` returns the
 * same `data` shape and nothing here changes.
 */
export const MOCK_RESULT = MOCK_API_RESPONSE.data

export const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"]
export const MAX_FILE_MB = 10
