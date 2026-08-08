import { Sparkles, BadgeCheck } from "lucide-react"
import Card from "../ui/Card.jsx"
import CountUp from "./CountUp.jsx"

/**
 * Headline prediction: disease name, confidence and a confidence badge.
 */
export default function PredictionCard({ prediction }) {
  const { disease, confidence, modelVersion, caseId, scannedAt } = prediction

  const tier =
    confidence >= 90
      ? { label: "High Confidence", classes: "bg-teal-50 text-teal-700 ring-teal-200" }
      : confidence >= 70
        ? { label: "Moderate Confidence", classes: "bg-amber-50 text-amber-700 ring-amber-200" }
        : { label: "Low Confidence", classes: "bg-orange-50 text-orange-700 ring-orange-200" }

  return (
    <Card className="relative overflow-hidden">
      {/* Ambient brand wash */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-brand opacity-[0.08] blur-2xl" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            <Sparkles className="h-3.5 w-3.5" />
            Primary Prediction
          </span>

          <div className="flex flex-col gap-2">
            <h3 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {disease}
            </h3>
            <p className="text-sm text-ink-muted">
              {modelVersion} · Case {caseId} · {scannedAt}
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-inset ${tier.classes}`}
          >
            <BadgeCheck className="h-4 w-4" />
            {tier.label}
          </span>
        </div>

        {/* Confidence figure */}
        <div className="flex flex-col items-start gap-1 rounded-xl3 bg-surface-soft px-8 py-6 ring-1 ring-inset ring-surface-border lg:items-center">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
            Confidence
          </span>
          <span className="gradient-text text-5xl font-bold tracking-tight sm:text-6xl">
            <CountUp value={confidence} decimals={1} suffix="%" />
          </span>
        </div>
      </div>
    </Card>
  )
}
