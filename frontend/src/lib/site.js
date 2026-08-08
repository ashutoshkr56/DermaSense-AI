/**
 * Central place for site-wide constants so navigation, footer, and pages
 * all stay in sync from a single source of truth.
 */
export const SITE = {
  name: "DermaSense AI",
  tagline: "Intelligent Skin Analysis",
  description:
    "Premium AI-powered skin analysis for early, confident dermatological insight.",
}

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Detection", to: "/detection" },
  { label: "Results", to: "/results" },
  { label: "About", to: "/about" },
]

export const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Detection", to: "/detection" },
      { label: "Results", to: "/results" },
      { label: "How it works", to: "/about" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/about" },
      { label: "Contact", to: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/about" },
      { label: "Terms", to: "/about" },
      { label: "Disclaimer", to: "/about" },
    ],
  },
]
