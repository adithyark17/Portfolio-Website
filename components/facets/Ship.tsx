import { clientWork, shipLines } from "@/lib/data";
import Reveal from "../Reveal";

export default function Ship() {
  return (
    <div className="space-y-16">
      {/* Live client sites */}
      <div className="grid gap-4 md:grid-cols-2">
        {clientWork.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="open →"
              className="group flex h-full flex-col rounded-lg border border-hairline bg-elev p-7 transition-colors hover:border-hairline-strong hover:bg-elev-2"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-mono font-bold text-ink" style={{ fontSize: "var(--fs-h3)" }}>
                  {c.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline font-mono text-sm text-dim transition-colors group-hover:border-signal group-hover:text-signal"
                >
                  ↗
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-signal">{c.display}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-dim">
                {c.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] text-dim"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Outcome lines */}
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
        {shipLines.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <div className="border-l border-hairline pl-5">
              <h3 className="font-mono text-sm font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
