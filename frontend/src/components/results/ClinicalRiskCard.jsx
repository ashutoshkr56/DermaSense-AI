import { Activity } from "lucide-react"
import Card from "../ui/Card.jsx"
import CircularProgress from "./CircularProgress.jsx"

const LEVELS = {
  Low: { color: "#17a294", badge: "bg-teal-50 text-teal-700 ring-teal-200" },
  Moderate: { color: "#e6a23c", badge: "bg-amber-50 text-amber-700 ring-amber-200" },
  Elevated: { color: "#e0623d", badge: "bg-orange-50 text-orange-700 ring-orange-200" },
  High: { color: "#dc2626", badge: "bg-red-50 text-red-700 ring-red-200" },
}

/**
 * Clinical risk score shown as an animated circular gauge with a level badge.
 */
export default function ClinicalRiskCard({ risk }) {
  const cfg = LEVELS[risk.level] ?? LEVELS.Low

  return (
    <Card className="flex h-full flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl2 bg-teal-50 text-teal-600">
          <Activity className="h-5 w-5" />
        </span>
        <h3 className="text-h3">Clinical Risk</h3>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-5 py-2">
        <CircularProgress value={risk.score} color={cfg.color} label="risk score" />

        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-inset ${cfg.badge}`}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: cfg.color }}
          />
          {risk.level} Risk
        </span>

        <p className="max-w-xs text-center text-sm text-ink-muted">
          {risk.summary}
        </p>
      </div>
    </Card>
  )
}
