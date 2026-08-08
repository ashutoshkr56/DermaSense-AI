import { motion } from "framer-motion"

/**
 * Wraps each page with a consistent enter/exit transition, driven by the
 * <AnimatePresence> in App.jsx keyed on the route path.
 */
export default function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
