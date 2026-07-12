"use client";

import { facets, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { openPalette } from "./CommandPalette";
import Magnetic from "./Magnetic";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-elev/85 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
          className="font-mono text-sm font-bold tracking-tight text-ink"
          data-cursor="top ↑"
        >
          {site.mark}
          <span className="caret" aria-hidden="true">
            ▍
          </span>
        </a>

        <nav aria-label="Facets" className="hidden items-center gap-5 lg:flex">
          {facets.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(f.id);
              }}
              className="font-mono text-xs text-dim transition-colors hover:text-signal"
            >
              {f.id}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={openPalette}
            className="flex min-h-9 items-center gap-2 rounded-full border border-hairline px-3 py-1.5 font-mono text-xs text-dim transition-colors hover:border-hairline-strong hover:text-ink"
            aria-label="Open command palette"
          >
            <kbd className="text-signal">⌘K</kbd>
            <span className="hidden md:inline">· jump anywhere</span>
          </button>

          <span className="hidden items-center gap-2 sm:flex" title={site.openTo}>
            <span className="status-dot" aria-hidden="true" />
            <span className="label normal-case tracking-normal">available</span>
          </span>

          <Magnetic>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
              className="inline-flex min-h-9 items-center rounded-full bg-ink px-4 py-1.5 font-mono text-xs font-bold text-bg transition-opacity hover:opacity-90"
              data-cursor="say hi →"
            >
              let&apos;s build →
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
