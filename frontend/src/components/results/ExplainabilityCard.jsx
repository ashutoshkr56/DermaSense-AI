import { ScanEye, ImageIcon, Flame } from "lucide-react"
import Card from "../ui/Card.jsx"

/**
 * Explainable AI: a premium split comparison between the original image and
 * the Grad-CAM heatmap that shows where the model focused.
 */
export default function ExplainabilityCard({ explainability }) {
  const { originalImage, heatmapImage, method, focus, caption } = explainability

  const panels = [
    {
      src: originalImage,
      title: "Original Image",
      icon: ImageIcon,
      chip: "Input",
      chipClasses: "bg-white/90 text-ink ring-surface-border",
    },
    {
      src: heatmapImage,
      title: `${method} Heatmap`,
      icon: Flame,
      chip: "Model Focus",
      chipClasses: "bg-orange-500/90 text-white ring-orange-300",
    },
  ]

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl2 bg-brand-50 text-brand-600">
            <ScanEye className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-h3">Explainable AI</h3>
            <p className="text-sm text-ink-muted">{method} attention mapping</p>
          </div>
        </div>
        <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-ink-muted ring-1 ring-inset ring-surface-border">
          Focus: {focus}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {panels.map((panel) => (
          <figure
            key={panel.title}
            className="group relative overflow-hidden rounded-xl3 ring-1 ring-inset ring-surface-border"
          >
            <img
              src={panel.src || "/placeholder.svg"}
              alt={panel.title}
              className="aspect-square w-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-ink/70 to-transparent p-3">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
                <panel.icon className="h-4 w-4" />
                {panel.title}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${panel.chipClasses}`}
              >
                {panel.chip}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Heatmap legend */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl3 bg-surface-soft px-4 py-3 ring-1 ring-inset ring-surface-border">
        <span className="text-xs font-medium text-ink-muted">Attention</span>
        <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-blue-500 via-green-400 via-yellow-400 to-red-500" />
        <span className="text-xs text-ink-muted">Low → High</span>
      </div>

      <p className="text-sm leading-relaxed text-ink-soft">{caption}</p>
    </Card>
  )
}
