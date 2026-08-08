import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Loader2, BrainCircuit } from "lucide-react"
import { ANALYSIS_STEPS } from "../../lib/mockData.js"
import { cn } from "../../lib/cn.js"

const STEP_MS = 1400

/**
 * Premium AI scanning animation. Advances through ANALYSIS_STEPS with an
 * animated scan line over the image and a live progress bar, then calls
 * `onComplete`. No plain spinner — the whole surface is the loader.
 *
 * @param {string} src            Image being "scanned".
 * @param {() => void} onComplete Fired once all steps finish.
 */
export default function AnalysisScanner({ src, onComplete }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (active >= ANALYSIS_STEPS.length) {
      const done = setTimeout(() => onComplete?.(), 700)
      return () => clearTimeout(done)
    }
    const t = setTimeout(() => setActive((i) => i + 1), STEP_MS)
    return () => clearTimeout(t)
  }, [active, onComplete])

  const progress = Math.min(100, Math.round((active / ANALYSIS_STEPS.length) * 100))

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-8 md:grid-cols-2 md:items-center"
    >
      {/* Scanning visual */}
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl3 border border-surface-border shadow-soft-lg">
        <img
          src={src || "/placeholder.svg"}
          alt="Image being analyzed"
          className="h-72 w-full object-cover sm:h-80"
        />
        {/* dark tint */}
        <div className="absolute inset-0 bg-brand-900/20" />

        {/* scan line */}
        <motion.div
          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-teal-300/40 to-transparent"
          animate={{ top: ["-25%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-x-0 h-0.5 bg-teal-300 shadow-[0_0_16px_2px_rgba(102,214,198,0.9)]"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* scan grid overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* corner brackets */}
        {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"].map(
          (pos) => (
            <span key={pos} className={cn("absolute h-7 w-7 rounded-sm border-teal-300/90", pos)} />
          ),
        )}

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-700 shadow-soft backdrop-blur">
          <BrainCircuit className="h-4 w-4" />
          Scanning…
        </div>
      </div>

      {/* Step list + progress */}
      <div>
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">AI Analysis in progress</span>
            <span className="text-sm font-semibold text-brand-600">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-brand-50">
            <motion.div
              className="h-full rounded-full bg-gradient-brand"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {ANALYSIS_STEPS.map((step, i) => {
            const state = i < active ? "done" : i === active ? "current" : "pending"
            return (
              <li
                key={step.key}
                className={cn(
                  "flex items-center gap-3 rounded-xl2 border px-4 py-3 transition-all duration-300 ease-out-soft",
                  state === "current" && "border-brand-200 bg-brand-50/70 shadow-soft",
                  state === "done" && "border-teal-100 bg-teal-50/60",
                  state === "pending" && "border-surface-border bg-white/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                    state === "done" && "bg-teal-500 text-white",
                    state === "current" && "bg-gradient-brand text-white",
                    state === "pending" && "bg-brand-50 text-ink-muted",
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {state === "done" ? (
                      <motion.span
                        key="done"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Check className="h-4 w-4" />
                      </motion.span>
                    ) : state === "current" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <span className="text-xs font-semibold">{i + 1}</span>
                    )}
                  </AnimatePresence>
                </span>

                <span
                  className={cn(
                    "text-sm font-medium",
                    state === "pending" ? "text-ink-muted" : "text-ink",
                  )}
                >
                  {step.label}
                  {state === "current" && <AnimatedDots />}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </motion.div>
  )
}

function AnimatedDots() {
  return (
    <span className="inline-flex">
      {[0, 1, 2].map((d) => (
        <motion.span
          key={d}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
        >
          .
        </motion.span>
      ))}
    </span>
  )
}
