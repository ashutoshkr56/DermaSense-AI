import { Link } from "react-router-dom"
import { Activity } from "lucide-react"
import { FOOTER_LINKS, SITE } from "../../lib/site.js"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-surface-border bg-surface-soft">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5" aria-label={SITE.name}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl2 bg-gradient-brand shadow-glow">
                <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold tracking-tight text-ink">
                Derma<span className="gradient-text">Sense</span>
              </span>
            </Link>
            <p className="max-w-sm text-body">{SITE.description}</p>
            <p className="text-sm text-ink-muted">
              For informational use only — not a substitute for professional
              medical advice.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-ink-soft transition-colors hover:text-brand-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-surface-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-muted">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="text-sm text-ink-muted">
            Built with care for better skin health.
          </p>
        </div>
      </div>
    </footer>
  )
}
