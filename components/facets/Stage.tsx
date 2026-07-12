import { stageItems } from "@/lib/data";
import Reveal from "../Reveal";

export default function Stage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {stageItems.map((s, i) => (
        <Reveal key={s.title} delay={(i % 2) * 0.08}>
          <article className="h-full rounded-lg border border-hairline bg-elev p-7 transition-colors hover:border-hairline-strong hover:bg-elev-2">
            <p className="label">{s.badge}</p>
            <h3 className="mt-3 font-mono text-lg font-bold text-ink">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-dim">{s.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
