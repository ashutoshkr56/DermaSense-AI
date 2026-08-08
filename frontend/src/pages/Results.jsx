import { useState } from "react"
import { FileText, Download, RotateCcw, ShieldCheck } from "lucide-react"

import PageWrapper from "../components/layout/PageWrapper.jsx"
import PrimaryButton from "../components/ui/PrimaryButton.jsx"
import SecondaryButton from "../components/ui/SecondaryButton.jsx"
import { MOCK_RESULT } from "../lib/mockData.js"

import Reveal from "../components/results/Reveal.jsx"
import PredictionCard from "../components/results/PredictionCard.jsx"
import ClinicalRiskCard from "../components/results/ClinicalRiskCard.jsx"
import SeverityCard from "../components/results/SeverityCard.jsx"
import ExplainabilityCard from "../components/results/ExplainabilityCard.jsx"
import RecommendationCard from "../components/results/RecommendationCard.jsx"
import PastAnalysisHistoryCard from "../components/results/PastAnalysisHistoryCard.jsx"

export default function Results() {
  // Read initial report from sessionStorage, fallback to mock data
  const [activeReport, setActiveReport] = useState(() => {
    try {
      const stored = sessionStorage.getItem("dermasense:result")
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed && parsed.prediction && parsed.severity) return parsed
      }
    } catch {
      /* storage unavailable */
    }
    return MOCK_RESULT
  })

  // Trigger history list reload on action success (if needed)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const triggerRefresh = () => setRefreshTrigger((prev) => prev + 1)

  return (
    <PageWrapper>
      <section className="container-page py-16 sm:py-24">
        {/* Report header */}
        <Reveal className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
              <FileText className="h-3.5 w-3.5" />
              AI Medical Report
            </span>
            <h1 className="text-h1">Analysis Report</h1>
            <p className="max-w-xl text-body">
              A clinical-style breakdown of your scan — prediction, risk, severity
              metrics, and an explainable view of the model&apos;s reasoning.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <SecondaryButton onClick={() => window.print()}>
              <Download className="h-4 w-4" />
              Export
            </SecondaryButton>
            <PrimaryButton to="/detection">
              <RotateCcw className="h-4 w-4" />
              New Scan
            </PrimaryButton>
          </div>
        </Reveal>

        {/* Report body */}
        <div className="mx-auto mt-12 flex max-w-5xl flex-col gap-6">
          <Reveal>
            <PredictionCard prediction={activeReport.prediction} />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-5">
            <Reveal delay={0.05} className="lg:col-span-2">
              <ClinicalRiskCard risk={activeReport.risk} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-3">
              <SeverityCard severity={activeReport.severity} />
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <ExplainabilityCard explainability={activeReport.explainability} />
          </Reveal>

          <Reveal delay={0.05}>
            <RecommendationCard recommendation={activeReport.recommendation} />
          </Reveal>

          <Reveal delay={0.1}>
            <PastAnalysisHistoryCard
              activeReport={activeReport}
              onSelectReport={setActiveReport}
              refreshTrigger={refreshTrigger}
            />
          </Reveal>

          <p className="mt-2 flex items-center justify-center gap-2 text-center text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-teal-500" />
            Demo experience with simulated results — not a medical diagnosis.
          </p>
        </div>
      </section>
    </PageWrapper>
  )
}
