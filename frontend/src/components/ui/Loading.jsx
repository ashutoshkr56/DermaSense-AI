import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

const sizes = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
}

/**
 * Loading indicator. Set `fullscreen` for a centered overlay with an
 * optional label, or use it inline for buttons and small surfaces.
 */
export default function Loading({
  size = "md",
  label = "Analyzing…",
  fullscreen = false,
  className,
}) {
  const spinner = (
    <span
      className={cn(
        "inline-block animate-spin rounded-full border-brand-100 border-t-brand-500",
        sizes[size],
        className,
      )}
      role="status"
      aria-label={label}
    />
  )

  if (!fullscreen) return spinner

  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-5">
      <div className="relative flex items-center justify-center">
        <motion.span
          className="absolute h-20 w-20 rounded-full bg-brand-100/60"
          animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        {spinner}
      </div>
      <p className="text-sm font-medium text-ink-muted">{label}</p>
    </div>
  )
}
