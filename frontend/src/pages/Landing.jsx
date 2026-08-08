import { motion } from "framer-motion"
import {
  Upload,
  Cpu,
  FileText,
  ScanFace,
  ShieldAlert,
  Eye,
  Activity,
  Gauge,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Check,
  Stethoscope,
  ShieldCheck,
} from "lucide-react"
import PageWrapper from "../components/layout/PageWrapper.jsx"
import PrimaryButton from "../components/ui/PrimaryButton.jsx"
import SecondaryButton from "../components/ui/SecondaryButton.jsx"
import SectionTitle from "../components/ui/SectionTitle.jsx"
import Card from "../components/ui/Card.jsx"

/* ---------------- data ---------------- */

const STEPS = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Image",
    body: "Drag and drop a clear photo of the area of concern. Your image is processed securely and privately.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    body: "Our deep-learning model scans the image, detecting patterns across thousands of dermatological references.",
  },
  {
    icon: FileText,
    step: "03",
    title: "Clinical Report",
    body: "Receive an explainable, confidence-scored report with severity, risk, and clear next steps.",
  },
]

const FEATURES = [
  {
    icon: ScanFace,
    title: "AI Disease Detection",
    body: "Identify potential skin conditions across a broad range of dermatological categories.",
  },
  {
    icon: ShieldAlert,
    title: "Clinical Risk Assessment",
    body: "Understand the urgency of a finding with a structured, evidence-based risk score.",
  },
  {
    icon: Eye,
    title: "Explainable AI",
    body: "Visual heatmaps show exactly which regions influenced each prediction.",
  },
  {
    icon: Activity,
    title: "Severity Analysis",
    body: "Quantify how pronounced a condition appears to help prioritize your care.",
  },
  {
    icon: Gauge,
    title: "AI Confidence",
    body: "Every result comes with a calibrated confidence level, never a black box.",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    body: "Actionable guidance on next steps, from self-care to specialist referral.",
  },
]

const STATS = [
  { value: "98.2%", label: "Detection accuracy" },
  { value: "40+", label: "Conditions recognized" },
  { value: "< 5s", label: "Average analysis time" },
  { value: "1.2M", label: "Images trained on" },
]

const REASONS = [
  {
    title: "Clinical-grade precision",
    body: "Trained and validated on large, diverse dermatological datasets for dependable results.",
  },
  {
    title: "Transparent by design",
    body: "Explainable heatmaps and confidence scores mean you always understand the why.",
  },
  {
    title: "Private and secure",
    body: "Images are encrypted in transit and never shared without your explicit consent.",
  },
  {
    title: "Built for everyone",
    body: "A calm, accessible experience that turns uncertainty into a confident next step.",
  },
]

/* ---------------- motion presets ---------------- */

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

/* Reusable scroll-reveal grid wrapper */
function RevealGroup({ children, className }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ---------------- page ---------------- */

export default function Landing() {
  return (
    <PageWrapper>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-hero">
        {/* animated background blobs */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-300/40 blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-teal-300/40 blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-page relative grid items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          {/* copy */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start gap-6"
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-soft backdrop-blur"
            >
              <Sparkles className="h-4 w-4" />
              AI-powered dermatology assistant
            </motion.span>

            <motion.h1 variants={item} className="text-display">
              Understand your skin with{" "}
              <span className="gradient-text">confident clarity</span>
            </motion.h1>

            <motion.p variants={item} className="max-w-xl text-lead">
              DermaSense AI analyzes skin images in seconds — surfacing
              explainable, clinical-grade insights that help you take the next
              step earlier and with more certainty.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-3"
            >
              <PrimaryButton to="/detection" size="lg">
                Start Detection
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </PrimaryButton>
              <SecondaryButton href="#how-it-works" size="lg">
                Learn More
              </SecondaryButton>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-2 flex items-center gap-6 text-sm text-ink-muted"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-500" />
                Private &amp; secure
              </span>
              <span className="inline-flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-brand-500" />
                Clinical-grade AI
              </span>
            </motion.div>
          </motion.div>

          {/* visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-xl4 border border-white/60 bg-white/70 p-3 shadow-soft-lg backdrop-blur"
            >
              <img
                src="/hero-derma.png"
                alt="AI dermatology scan visualization"
                className="aspect-[4/5] w-full rounded-xl3 object-cover"
              />
            </motion.div>

            {/* floating glass card — confidence */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
              className="absolute -left-4 top-10 sm:-left-8"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-3 rounded-xl3 border border-white/60 bg-white/80 px-4 py-3 shadow-soft-lg backdrop-blur-xl"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Gauge className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-bold leading-none text-ink">
                    98.2%
                  </p>
                  <p className="text-xs text-ink-muted">AI confidence</p>
                </div>
              </motion.div>
            </motion.div>

            {/* floating glass card — analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
              className="absolute -right-2 bottom-12 sm:-right-6"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-3 rounded-xl3 border border-white/60 bg-white/80 px-4 py-3 shadow-soft-lg backdrop-blur-xl"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-none text-ink">
                    Analysis complete
                  </p>
                  <p className="text-xs text-ink-muted">Report ready</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="container-page scroll-mt-24 py-20 sm:py-28">
        <SectionTitle
          eyebrow="How it works"
          title="From photo to clarity in three steps"
          description="A frictionless flow designed to turn a single image into a report you can act on."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <motion.div key={s.step} variants={reveal}>
              <Card hover className="h-full">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl2 bg-gradient-brand text-white shadow-glow">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="text-2xl font-bold text-surface-border">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-6 text-h3">{s.title}</h3>
                <p className="mt-3 text-body">{s.body}</p>
              </Card>
            </motion.div>
          ))}
        </RevealGroup>
      </section>

      {/* ============ FEATURES GRID ============ */}
      <section className="bg-surface-soft py-20 sm:py-28">
        <div className="container-page">
          <SectionTitle
            eyebrow="Capabilities"
            title="Everything you need for a confident read"
            description="A complete diagnostic toolkit, engineered for accuracy and transparency."
          />

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <motion.div key={f.title} variants={reveal}>
                <Card hover className="group h-full">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl2 bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-gradient-brand group-hover:text-white">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-h3">{f.title}</h3>
                  <p className="mt-3 text-body">{f.body}</p>
                </Card>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ============ STATISTICS ============ */}
      <section className="container-page py-20 sm:py-28">
        <RevealGroup className="grid gap-6 rounded-xl4 border border-surface-border bg-gradient-brand px-8 py-14 sm:grid-cols-2 sm:px-12 lg:grid-cols-4">
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={reveal}
              className="text-center"
            >
              <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-white/80">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </section>

      {/* ============ WHY CHOOSE ============ */}
      <section className="bg-surface-soft py-20 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionTitle
              align="left"
              eyebrow="Why DermaSense"
              title="Trusted intelligence, made human"
              description="We pair state-of-the-art models with a calm, transparent experience — so technology serves your peace of mind."
            />
            <div className="mt-8">
              <PrimaryButton to="/detection" size="lg">
                Start Detection
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </PrimaryButton>
            </div>
          </div>

          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {REASONS.map((r) => (
              <motion.div key={r.title} variants={reveal}>
                <Card hover className="h-full">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-body">{r.body}</p>
                </Card>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="container-page py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Card
            variant="gradient"
            className="relative overflow-hidden bg-gradient-brand px-8 py-16 text-center sm:px-16"
          >
            {/* soft animated blob */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6">
              <h2 className="text-h1 text-white">Ready to check your skin?</h2>
              <p className="text-lg leading-relaxed text-white/85">
                Get started with a free analysis. No account required for your
                first scan.
              </p>
              <PrimaryButton
                to="/detection"
                size="lg"
                className="bg-white !text-brand-700 shadow-soft-lg hover:bg-white"
              >
                Start Detection
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </PrimaryButton>
            </div>
          </Card>
        </motion.div>
      </section>
    </PageWrapper>
  )
}
