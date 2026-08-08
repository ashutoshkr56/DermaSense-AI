import { motion } from "framer-motion"
import { X, CheckCircle2 } from "lucide-react"

/**
 * Animated preview of the selected image with a remove control.
 *
 * @param {string} src       Object URL of the selected image.
 * @param {string} fileName  Original file name.
 * @param {number} fileSize  File size in bytes.
 * @param {() => void} onRemove
 */
export default function ImagePreview({ src, fileName, fileSize, onRemove }) {
  const sizeLabel = fileSize ? `${(fileSize / (1024 * 1024)).toFixed(2)} MB` : ""

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center"
    >
      <div className="group relative overflow-hidden rounded-xl3 border border-surface-border bg-white shadow-soft-lg">
        <img
          src={src || "/placeholder.svg"}
          alt="Selected skin area preview"
          className="h-72 w-full max-w-md object-cover sm:h-80"
        />

        <button
          onClick={onRemove}
          aria-label="Remove image"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-all duration-300 ease-out-soft hover:scale-105 hover:text-red-500"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-4 py-3">
          <div className="flex items-center gap-2 text-white">
            <CheckCircle2 className="h-4 w-4 text-teal-300" />
            <span className="truncate text-sm font-medium">{fileName}</span>
            {sizeLabel && <span className="ml-auto text-xs text-white/70">{sizeLabel}</span>}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-muted">
        Image ready. Run the analysis when you&apos;re set.
      </p>
    </motion.div>
  )
}
