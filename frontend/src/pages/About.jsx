import {
  Microscope,
  ShieldAlert,
  Eye,
  Gauge,
  Stethoscope,
  Cpu,
  Layers,
  Braces,
  Palette,
  Sparkles,
  Waypoints,
  AlertTriangle,
  Check,
} from "lucide-react"
import PageWrapper from "../components/layout/PageWrapper.jsx"
import SectionTitle from "../components/ui/SectionTitle.jsx"
import Card from "../components/ui/Card.jsx"
import Reveal from "../components/results/Reveal.jsx"
import AnimatedIcon from "../components/about/AnimatedIcon.jsx"

const FEATURES = [
  {
    icon: Microscope,
    tone: "brand",
    title: "AI Skin Disease Detection",
    body: "A deep convolutional network classifies dermoscopic images across multiple skin-condition categories, returning the most probable diagnosis with a calibrated confidence score.",
    points: [
      "Multi-class lesion classification",
      "Calibrated confidence scoring",
      "Trained on curated dermatology datasets",
    ],
  },
  {
    icon: ShieldAlert,
    tone: "teal",
    title: "Clinical Risk Assessment",
    body: "Each prediction is mapped to a clinical risk tier, translating raw model output into an intuitive low-to-critical scale that mirrors how clinicians triage cases.",
    points: ["Low → Critical risk tiers", "Probability-weighted scoring", "Fast triage signal"],
  },
  {
    icon: Eye,
    tone: "mix",
    title: "Explainable AI (Grad-CAM)",
    body: "Grad-CAM heatmaps reveal exactly which regions of the lesion drove the model's decision, turning a black box into a transparent, reviewable second opinion.",
    points: ["Grad-CAM attention maps", "Side-by-side visual review", "Trust through transparency"],
  },
  {
    icon: Gauge,
    tone: "brand",
    title: "Severity Analysis",
    body: "The engine quantifies lesion size, color irregularity, boundary definition and texture, producing a structured breakdown of the visual features behind the diagnosis.",
    points: ["Size & border metrics", "Color & texture irregularity", "Structured feature breakdown"],
  },
  {
    icon: Stethoscope,
    tone: "teal",
    title: "Smart Recommendation Engine",
    body: "Based on risk and severity, the system generates clear, tiered next-step guidance — from routine self-monitoring to prompt specialist referral.",
    points: ["Context-aware guidance", "Escalation-level recommendations", "Plain-language next steps"],
  },
]

const TECH = [
  { icon: Cpu, label: "PyTorch / CNN", tone: "brand", note: "Model inference" },
  { icon: Layers, label: "Grad-CAM XAI", tone: "teal", note: "Explainability" },
  { icon: Braces, label: "React + Vite", tone: "brand", note: "Frontend" },
  { icon: Palette, label: "Tailwind CSS", tone: "teal", note: "Design system" },
  { icon: Sparkles, label: "Framer Motion", tone: "mix", note: "Motion" },
  { icon: Waypoints, label: "FastAPI (REST)", tone: "brand", note: "Inference API" },
]

export default function About() {
  return (
    <PageWrapper>
      {/* Project Overview — text only, no imagery */}
      <section className="bg-gradient-hero">
        <div className="container-page flex flex-col items-center py-20 text-center sm:py-28">
          <Reveal className="flex max-w-3xl flex-col items-center gap-6">
            <span className="text-eyebrow">About the Platform</span>
            <h1 className="text-display text-balance">
              AI-assisted skin screening, <span className="gradient-text">explained clearly</span>
            </h1>
            <p className="text-lead text-pretty">
              DermaSense AI combines deep-learning image analysis, explainable heatmaps and clinical
              risk scoring into one calm, approachable experience — designed to support early skin
              health awareness for patients and clinicians alike.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {["Explainable", "Fast", "Educational"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-surface-border bg-white/70 px-4 py-1.5 text-sm font-medium text-ink-soft backdrop-blur"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities — elegant rounded cards with icons */}
      <section className="container-page py-20 sm:py-28">
        <SectionTitle
          eyebrow="What it does"
          title="A complete screening pipeline"
          description="Five connected capabilities take a single image from raw pixels to a clear, explainable recommendation."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.07}>
              <Card hover className="flex h-full flex-col gap-5">
                <div className="flex items-center gap-4">
                  <AnimatedIcon icon={feature.icon} tone={feature.tone} />
                  <h3 className="text-h3">{feature.title}</h3>
                </div>
                <p className="text-body">{feature.body}</p>
                {/* thin divider */}
                <div className="h-px w-full bg-surface-border" />
                <ul className="mt-auto flex flex-col gap-2.5">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-teal-500" strokeWidth={2.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-surface-soft py-20 sm:py-28">
        <div className="container-page">
          <SectionTitle
            eyebrow="Under the hood"
            title="Technology stack"
            description="A modern, production-minded toolchain spanning model inference, explainability and interface."
          />

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
            {TECH.map((tech, i) => (
              <Reveal key={tech.label} delay={i * 0.06}>
                <div className="flex h-full flex-col items-center gap-3 rounded-xl4 border border-surface-border bg-white p-6 text-center shadow-soft transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-soft-lg">
                  <AnimatedIcon icon={tech.icon} tone={tech.tone} className="h-12 w-12" />
                  <span className="text-sm font-semibold text-ink">{tech.label}</span>
                  <span className="text-xs text-ink-muted">{tech.note}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Disclaimer — subtle warning card */}
      <section className="container-page py-20 sm:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <div className="flex flex-col items-start gap-5 rounded-xl4 border border-amber-200 bg-amber-50 p-8 sm:flex-row sm:p-10">
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <AlertTriangle className="h-6 w-6" strokeWidth={2} />
            </span>
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-amber-900">Professional Disclaimer</h2>
              <p className="text-base leading-relaxed text-amber-800">
                This application is intended only for AI-assisted screening and educational
                purposes. It is not a substitute for professional medical diagnosis, advice, or
                treatment. Always consult a qualified healthcare provider or dermatologist regarding
                any medical concern.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </PageWrapper>
  )
}
