import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ScanSearch, RotateCcw, ShieldCheck } from "lucide-react"

import PageWrapper from "../components/layout/PageWrapper.jsx"
import SectionTitle from "../components/ui/SectionTitle.jsx"
import Card from "../components/ui/Card.jsx"
import PrimaryButton from "../components/ui/PrimaryButton.jsx"
import SecondaryButton from "../components/ui/SecondaryButton.jsx"
import UploadZone from "../components/detection/UploadZone.jsx"
import ImagePreview from "../components/detection/ImagePreview.jsx"
import AnalysisScanner from "../components/detection/AnalysisScanner.jsx"
import { analyzeSkinImage } from "../lib/api.js"

// Flow states: "idle" → "preview" → "analyzing"
export default function Detection() {
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState("")
  const [phase, setPhase] = useState("idle")

  // Clean up the object URL when it changes or unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleSelect(selected) {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(selected)
    setPreviewUrl(URL.createObjectURL(selected))
    setPhase("preview")
  }

  function handleRemove() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl("")
    setPhase("idle")
  }

  function handleAnalyze() {
    setPhase("analyzing")
  }

  async function handleComplete() {
    // Fetch the structured report from the (mock) inference API, then hand the
    // renderable `data` body to the Results page. Swapping in a real FastAPI
    // backend only touches src/lib/api.js — this stays the same.
    try {
      const response = await analyzeSkinImage(file)
      sessionStorage.setItem("dermasense:result", JSON.stringify(response.data))
    } catch (err) {
      console.error("ANALYSIS ERROR:", err)
      /* analysis or storage unavailable — Results falls back to mock */
    }
    navigate("/results")
  }

  return (
    <PageWrapper>
      <section className="container-page py-16 sm:py-24">
        <SectionTitle
          eyebrow="Detection"
          title="Upload an image to begin"
          description="Add a clear photo of the skin area and our AI will walk through a full clinical-style analysis. Your image stays on your device."
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <Card variant="gradient" className="overflow-hidden">
            <AnimatePresence mode="wait">
              {phase === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <UploadZone onSelect={handleSelect} />
                </motion.div>
              )}

              {phase === "preview" && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center"
                >
                  <ImagePreview
                    src={previewUrl}
                    fileName={file?.name}
                    fileSize={file?.size}
                    onRemove={handleRemove}
                  />

                  <div className="mt-8 flex flex-col-reverse items-center gap-3 sm:flex-row">
                    <SecondaryButton size="lg" onClick={handleRemove}>
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </SecondaryButton>
                    <PrimaryButton size="lg" onClick={handleAnalyze}>
                      <ScanSearch className="h-5 w-5" />
                      Analyze Image
                    </PrimaryButton>
                  </div>
                </motion.div>
              )}

              {phase === "analyzing" && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <AnalysisScanner src={previewUrl} onComplete={handleComplete} />
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-teal-500" />
            Demo experience with simulated results — not a medical diagnosis.
          </p>
        </div>
      </section>
    </PageWrapper>
  )
}
