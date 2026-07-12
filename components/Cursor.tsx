"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * Custom cursor: amber dot + trailing ring. Over elements carrying
 * [data-cursor="verb text"] the ring grows and shows the verb.
 * Fine pointers only; disabled under prefers-reduced-motion.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const verbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-live");
    return () => document.documentElement.classList.remove("cursor-live");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const verb = verbRef.current!;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    // hidden until the pointer actually moves, so it never sits at 0,0
    dot.style.opacity = "0";
    ring.style.opacity = "0";

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.opacity = "";
      ring.style.opacity = "";
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
    };

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor], a, button, [role='button']"
      );
      if (target) {
        const label = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
        if (label) {
          ring.dataset.mode = "verb";
          verb.textContent = label;
        } else {
          ring.dataset.mode = "hover";
        }
      } else {
        ring.dataset.mode = "idle";
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      const half = ring.offsetWidth / 2;
      ring.style.transform = `translate(${rx - half}px, ${ry - half}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" data-mode="idle">
        <span ref={verbRef} className="cursor-verb" />
      </div>
    </div>
  );
}
