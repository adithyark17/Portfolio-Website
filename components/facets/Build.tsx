import { domains, experience, projects, stackGroups } from "@/lib/data";
import Reveal from "../Reveal";

export default function Build() {
  return (
    <div className="space-y-20">
      {/* Domain cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {domains.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.07}>
            <article className="group h-full rounded-lg border border-hairline bg-elev p-6 transition-colors hover:border-hairline-strong hover:bg-elev-2">
              <h3 className="font-mono font-bold text-ink" style={{ fontSize: "var(--fs-h3)" }}>
                {d.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-dim">{d.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Stack pill groups */}
      <div>
        <Reveal>
          <p className="label">// stack</p>
        </Reveal>
        <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.05}>
              <p className="label">{g.group}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-hairline px-3 py-1.5 font-mono text-xs text-dim transition-colors hover:border-hairline-strong hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project cards */}
      <div>
        <Reveal>
          <p className="label">// selected work</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.07}>
              <article className="flex h-full flex-col rounded-lg border border-hairline bg-elev p-6 transition-colors hover:border-hairline-strong hover:bg-elev-2">
                <p className="label">{p.type}</p>
                <h3 className="mt-3 font-mono text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-dim">
                  {p.description}
                </p>
                <p className="mt-4 font-mono text-xs text-mute">// {p.angle}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] text-dim"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Experience table */}
      <div>
        <Reveal>
          <p className="label">// experience</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Work experience</caption>
              <tbody>
                {experience.map((row) => (
                  <tr
                    key={`${row.role}-${row.period}`}
                    className="group border-t border-hairline transition-colors last:border-b hover:bg-wash"
                  >
                    <td className="whitespace-nowrap py-5 pr-6 align-top font-mono text-xs text-mute">
                      {row.period}
                    </td>
                    <td className="py-5 pr-6 align-top">
                      <span className="block font-mono text-sm font-bold text-ink">
                        {row.role}
                      </span>
                      <span className="font-mono text-xs text-signal">{row.org}</span>
                    </td>
                    <td className="max-w-md py-5 align-top text-sm leading-relaxed text-dim">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
