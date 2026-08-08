import { SlidersHorizontal } from "lucide-react"
import Card from "../ui/Card.jsx"
import AnimatedBar from "./AnimatedBar.jsx"

/**
 * Severity analysis: a set of animated progress bars for each feature metric.
 */
export default function SeverityCard({ severity }) {
  return (
    <Card className="flex h-full flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl2 bg-brand-50 text-brand-600">
          <SlidersHorizontal className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-h3">Severity Analysis</h3>
          <p className="text-sm text-ink-muted">Feature-level breakdown</p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {severity.map((item, i) => (
          <AnimatedBar
            key={item.key}
            label={item.label}
            value={item.value}
            note={item.note}
            delay={i * 0.08}
          />
        ))}
      </div>
    </Card>
  )
}
