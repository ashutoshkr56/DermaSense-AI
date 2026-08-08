import { useEffect, useRef, useState } from "react"

/**
 * Counts a number up from 0 to `value` when it first scrolls into view.
 *
 * @param {number} value      Target number.
 * @param {number} [duration] Animation length in ms.
 * @param {number} [decimals] Decimal places to render.
 * @param {string} [suffix]   Appended after the number (e.g. "%").
 * @param {string} [prefix]   Prepended before the number.
 */
export default function CountUp({
  value,
  duration = 1400,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true

        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
        if (prefersReduced) {
          setDisplay(value)
          return
        }

        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          // easeOutExpo for a premium settle
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
          setDisplay(value * eased)
          if (progress < 1) requestAnimationFrame(tick)
          else setDisplay(value)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  )
}
