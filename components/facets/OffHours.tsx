import { offHours } from "@/lib/data";
import Reveal from "../Reveal";

export default function OffHours() {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {offHours.map((o, i) => (
        <Reveal key={o.title} delay={i * 0.07}>
          <div className="border-l border-hairline pl-5">
            <h3 className="font-mono text-sm font-bold text-signal">~/{o.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-dim">{o.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
