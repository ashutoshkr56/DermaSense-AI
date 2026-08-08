import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

/**
 * Section heading block with an optional eyebrow label and description.
 *
 * @param {string} [eyebrow]
 * @param {string} title
 * @param {string} [description]
 * @param {"left"|"center"} [align]
 */
export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}) {
  const isCenter = align === "center"

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className,
      )}
    >
      {eyebrow && <span className="text-eyebrow">{eyebrow}</span>}
      <h2 className="text-h1">{title}</h2>
      {description && <p className="text-lead">{description}</p>}
    </motion.div>
  )
}
