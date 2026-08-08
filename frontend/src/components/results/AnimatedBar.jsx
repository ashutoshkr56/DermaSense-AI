import { motion } from "framer-motion"
import CountUp from "./CountUp.jsx"

/**
 * A labelled progress bar whose fill grows in when scrolled into view.
 * The color shifts from teal → amber → red as the value rises.
 *
 * @param {string} label
 * @param {number} value  0–100.
 * @param {string} [note] Small caption under the label row.
 * @param {number} [delay] Stagger delay in seconds.
 */
export default function AnimatedBar({ label, value, note, delay = 0 }) {
  const color =
    value >= 70 ? "#e0623d" : value >= 45 ? "#e6a23c" : "#17a294"

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-ink">{label}</span>
        <span className="text-sm font-semibold tabular-nums text-ink">
          <CountUp value={value} suffix="%" duration={1300} />
        </span>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-soft ring-1 ring-inset ring-surface-border">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>

      {note && <p className="text-xs text-ink-muted">{note}</p>}
    </div>
  )
}
