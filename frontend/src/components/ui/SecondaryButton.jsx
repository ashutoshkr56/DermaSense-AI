import { Link } from "react-router-dom"
import { cn } from "../../lib/cn.js"

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
}

/**
 * Secondary button — quiet, bordered surface that complements the primary CTA.
 * Renders as a router <Link>, an <a>, or a native <button> depending on props.
 */
export default function SecondaryButton({
  children,
  to,
  href,
  size = "md",
  className,
  ...props
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full",
    "border border-surface-border bg-white font-semibold text-ink",
    "shadow-soft transition-all duration-300 ease-out-soft",
    "hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700",
    "focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100",
    "active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60",
    sizes[size],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
