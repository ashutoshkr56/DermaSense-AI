import { motion } from "framer-motion"
import CountUp from "./CountUp.jsx"

/**
 * Animated circular progress ring. The stroke draws itself in when scrolled
 * into view and the center number counts up in sync.
 *
 * @param {number} value    0–100.
 * @param {string} color    Stroke color (CSS value).
 * @param {number} [size]   Diameter in px.
 * @param {string} [label]  Small label under the number.
 */
export default function CircularProgress({
  value,
  color = "#2f83f7",
  size = 168,
  stroke = 12,
  label,
}) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - value / 100)

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-surface-border"
        />
        {/* Animated value */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold tracking-tight text-ink">
          <CountUp value={value} suffix="%" duration={1400} />
        </span>
        {label && (
          <span className="mt-0.5 text-xs font-medium text-ink-muted">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
