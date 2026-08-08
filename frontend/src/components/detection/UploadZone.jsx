import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { UploadCloud, ImageIcon, ScanLine, Sparkles } from "lucide-react"
import PrimaryButton from "../ui/PrimaryButton.jsx"
import { cn } from "../../lib/cn.js"
import { ACCEPTED_TYPES, MAX_FILE_MB } from "../../lib/mockData.js"

/**
 * Empty-state upload surface: drag & drop, browse button, and an animated
 * illustration. Calls `onSelect(file)` with a valid image file.
 */
export default function UploadZone({ onSelect }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState("")

  function validateAndSend(file) {
    if (!file) return
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please upload a PNG, JPG, or WEBP image.")
      return
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`Image must be under ${MAX_FILE_MB}MB.`)
      return
    }
    setError("")
    onSelect(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    validateAndSend(e.dataTransfer.files?.[0])
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "relative overflow-hidden rounded-xl3 border-2 border-dashed px-6 py-16 text-center sm:py-20",
        "transition-all duration-300 ease-out-soft",
        dragging
          ? "border-brand-400 bg-brand-50/70"
          : "border-brand-200 bg-white/60 hover:border-brand-300 hover:bg-brand-50/40",
      )}
    >
      {/* Animated illustration */}
      <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full bg-brand-100/70"
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 0.35, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute inset-4 rounded-full bg-teal-100/70"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.div
          className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-brand text-white shadow-glow"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <UploadCloud className="h-9 w-9" />
        </motion.div>

        <motion.span
          className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-teal-500 shadow-soft"
          animate={{ y: [0, -5, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="h-4 w-4" />
        </motion.span>
        <motion.span
          className="absolute -bottom-1 -left-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-500 shadow-soft"
          animate={{ y: [0, 5, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <ScanLine className="h-4 w-4" />
        </motion.span>
      </div>

      <h3 className="text-xl font-semibold text-ink sm:text-2xl">
        {dragging ? "Drop to upload" : "Drag & drop your image"}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        Upload a clear, well-lit photo of the skin area. PNG, JPG or WEBP up to {MAX_FILE_MB}MB.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3">
        <PrimaryButton size="lg" onClick={() => inputRef.current?.click()}>
          <ImageIcon className="h-5 w-5" />
          Browse Image
        </PrimaryButton>
        <span className="text-xs text-ink-muted">or drop a file anywhere in this area</span>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 text-sm font-medium text-red-500"
        >
          {error}
        </motion.p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        className="hidden"
        onChange={(e) => validateAndSend(e.target.files?.[0])}
      />
    </div>
  )
}
