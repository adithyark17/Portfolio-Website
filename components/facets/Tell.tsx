import { tellItems } from "@/lib/data";
import Reveal from "../Reveal";

export default function Tell() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {tellItems.map((t, i) => (
        <Reveal key={t.title} delay={i * 0.08}>
          <article className="flex h-full flex-col rounded-lg border border-hairline bg-elev p-7 transition-colors hover:border-hairline-strong hover:bg-elev-2">
            <p className="font-mono text-2xl font-bold text-ink">{t.stat}</p>
            <h3 className="mt-4 font-mono text-sm font-bold text-ink">{t.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-dim">{t.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
