import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

/**
 * A soft gradient tile that holds a lucide icon and gently animates
 * (float + subtle rotation) forever, with a hover pop.
 */
export default function AnimatedIcon({ icon: Icon, tone = "brand", className }) {
  const tones = {
    brand: "from-brand-500 to-brand-600 shadow-[0_12px_30px_-8px_rgba(47,131,247,0.55)]",
    teal: "from-teal-400 to-teal-600 shadow-[0_12px_30px_-8px_rgba(23,162,148,0.5)]",
    mix: "from-brand-500 to-teal-500 shadow-[0_12px_30px_-8px_rgba(47,131,247,0.45)]",
  }

  return (
    <motion.span
      initial={{ scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      whileHover={{ scale: 1.08, rotate: -3 }}
      className={cn(
        "relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white",
        tones[tone],
        className,
      )}
    >
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="flex items-center justify-center"
      >
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </motion.span>
    </motion.span>
  )
}
