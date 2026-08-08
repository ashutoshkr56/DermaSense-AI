import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Siren,
  ArrowRight,
} from "lucide-react"
import Card from "../ui/Card.jsx"

/**
 * Color-coded recommendation. The active alert level (green/yellow/orange/red)
 * is rendered prominently, with the full escalation scale shown beneath.
 */
const LEVELS = {
  green: {
    label: "Routine",
    icon: CheckCircle2,
    surface: "bg-emerald-50 ring-emerald-200",
    accent: "text-emerald-700",
    dot: "bg-emerald-500",
    iconWrap: "bg-emerald-500 text-white",
  },
  yellow: {
    label: "Monitor",
    icon: AlertCircle,
    surface: "bg-amber-50 ring-amber-200",
    accent: "text-amber-700",
    dot: "bg-amber-500",
    iconWrap: "bg-amber-500 text-white",
  },
  orange: {
    label: "Consult Soon",
    icon: AlertTriangle,
    surface: "bg-orange-50 ring-orange-200",
    accent: "text-orange-700",
    dot: "bg-orange-500",
    iconWrap: "bg-orange-500 text-white",
  },
  red: {
    label: "Urgent",
    icon: Siren,
    surface: "bg-red-50 ring-red-200",
    accent: "text-red-700",
    dot: "bg-red-500",
    iconWrap: "bg-red-500 text-white",
  },
}

const ORDER = ["green", "yellow", "orange", "red"]

export default function RecommendationCard({ recommendation }) {
  const cfg = LEVELS[recommendation.level] ?? LEVELS.green
  const Icon = cfg.icon

  return (
    <Card className="flex flex-col gap-6">
      <h3 className="text-h3">Recommendation</h3>

      {/* Active alert */}
      <div className={`flex flex-col gap-4 rounded-xl3 p-6 ring-1 ring-inset ${cfg.surface}`}>
        <div className="flex items-start gap-4">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl2 ${cfg.iconWrap}`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <div className="flex flex-col gap-1">
            <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${cfg.accent}`}>
              {cfg.label} · Alert Level
            </span>
            <h4 className="text-lg font-semibold text-ink">
              {recommendation.title}
            </h4>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-ink-soft">
          {recommendation.message}
        </p>

        <ul className="flex flex-col gap-2">
          {recommendation.actions.map((action) => (
            <li key={action} className="flex items-start gap-2 text-sm text-ink-soft">
              <ArrowRight className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.accent}`} />
              {action}
            </li>
          ))}
        </ul>
      </div>

      {/* Escalation scale */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
          Alert Scale
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ORDER.map((key) => {
            const level = LEVELS[key]
            const active = key === recommendation.level
            return (
              <div
                key={key}
                className={`flex items-center gap-2 rounded-xl2 px-3 py-2 text-xs font-medium ring-1 ring-inset transition ${
                  active
                    ? `${level.surface} ${level.accent}`
                    : "bg-surface-soft text-ink-muted ring-surface-border"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${active ? level.dot : "bg-ink-muted/30"}`}
                />
                {level.label}
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
