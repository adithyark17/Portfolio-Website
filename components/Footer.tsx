"use client";

import { footer, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-hairline bg-elev scroll-mt-20">
      <div className="container-site py-24 sm:py-32">
        <Reveal>
          <p className="label flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            {site.openTo}
          </p>
          <h2
            className="mt-6 max-w-4xl font-mono font-extrabold leading-[1.02] tracking-[-0.02em] text-ink"
            style={{ fontSize: "var(--fs-display)" }}
          >
            {footer.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 font-mono text-sm font-bold text-bg transition-opacity hover:opacity-90"
                data-cursor="say hi →"
              >
                {site.email} →
              </a>
            </Magnetic>
            {[
              { label: "github ↗", href: site.github },
              { label: "linkedin ↗", href: site.linkedin },
              { label: "resume ↓", href: site.resume },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-hairline px-5 py-3 font-mono text-sm text-dim transition-colors hover:border-hairline-strong hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
          <p className="font-mono text-xs text-mute">{footer.closing}</p>
          <p className="font-mono text-xs text-mute">
            © {new Date().getFullYear()} {site.name}
          </p>
          <button
            onClick={() => scrollToId("top")}
            className="font-mono text-xs text-dim transition-colors hover:text-signal"
          >
            back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
