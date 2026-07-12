"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

const LINE_H = 32;

/** Decorative line-number gutter along the left edge; numbers track scroll. */
export default function Gutter() {
  const [count, setCount] = useState(0);
  const [offset, setOffset] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const measure = () => setCount(Math.ceil(window.innerHeight / LINE_H));
    measure();
    window.addEventListener("resize", measure);

    let onScroll: (() => void) | undefined;
    if (!prefersReducedMotion()) {
      onScroll = () => {
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() =>
          setOffset(Math.floor(window.scrollY / LINE_H))
        );
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      window.removeEventListener("resize", measure);
      if (onScroll) window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-0 z-0 hidden w-10 select-none flex-col items-end overflow-hidden pr-2 pt-1 xl:flex"
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="font-mono text-[10px] leading-8 text-mute/50"
        >
          {String(offset + i + 1).padStart(3, "0")}
        </span>
      ))}
    </div>
  );
}
