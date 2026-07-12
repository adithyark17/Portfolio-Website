import type { ReactNode } from "react";
import type { FacetMeta } from "@/lib/data";
import Reveal from "./Reveal";

/** Shared facet shell: file-path eyebrow → command title → thesis → proof. */
export default function FacetSection({
  facet,
  index,
  children,
}: {
  facet: FacetMeta;
  index: number;
  children: ReactNode;
}) {
  return (
    <section
      id={facet.id}
      aria-labelledby={`${facet.id}-title`}
      className="border-t border-hairline scroll-mt-20"
    >
      <div className="container-site py-24 sm:py-32">
        <Reveal>
          <p className="label flex items-center gap-3">
            <span>{facet.path}</span>
            <span aria-hidden="true">// {String(index + 1).padStart(2, "0")}</span>
          </p>
          <h2
            id={`${facet.id}-title`}
            className="mt-4 font-mono font-bold leading-[0.98] tracking-[-0.02em] text-ink"
            style={{ fontSize: "var(--fs-display)" }}
          >
            {facet.command}
            <span className="text-signal" aria-hidden="true">
              _
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">
            {facet.thesis}
          </p>
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
