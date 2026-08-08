import { cn } from "../../lib/cn.js"

/**
 * Reusable surface card with soft shadows and rounded corners.
 *
 * @param {boolean} [hover]  Enable lift-on-hover animation.
 * @param {"soft"|"outline"|"gradient"} [variant]
 */
export default function Card({
  children,
  className,
  hover = false,
  variant = "soft",
  ...props
}) {
  const variants = {
    soft: "bg-white border border-surface-border shadow-soft",
    outline: "bg-surface-soft border border-surface-border",
    gradient: "bg-gradient-soft border border-surface-border shadow-soft",
  }

  return (
    <div
      className={cn(
        "rounded-xl4 p-6 sm:p-8",
        "transition-all duration-300 ease-out-soft",
        variants[variant],
        hover && "hover:-translate-y-1 hover:shadow-soft-lg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
