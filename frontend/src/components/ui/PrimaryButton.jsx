import { Link } from "react-router-dom"
import { cn } from "../../lib/cn.js"

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
}

/**
 * Primary call-to-action button. Renders as a router <Link> when `to` is
 * provided, an <a> when `href` is provided, otherwise a native <button>.
 */
export default function PrimaryButton({
  children,
  to,
  href,
  size = "md",
  className,
  ...props
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full",
    "bg-gradient-brand font-semibold text-white shadow-glow",
    "transition-all duration-300 ease-out-soft",
    "hover:-translate-y-0.5 hover:shadow-soft-lg",
    "focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200",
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
