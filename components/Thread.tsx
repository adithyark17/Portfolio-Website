"use client";
import { useEffect, useRef, useState } from "react";
import { calm } from "@/lib/visit";

type Stop = { x: number; y: number; label: string; flip: boolean };

/* The payment. One line leaves the rosette, passes each [data-stop] section and ends at the receipt. */
export default function Thread() {
  const svg = useRef<SVGSVGElement>(null), ink = useRef<SVGPathElement>(null);
  const [plan, setPlan] = useState<{ d: string; stops: Stop[]; h: number; dark: number } | null>(null);

  useEffect(() => {
    const main = svg.current!.parentElement!;
    const lay = () => {
      const box = main.getBoundingClientRect(), wide = box.width > 860;
      const at = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.x - box.x, y: r.y - box.y, w: r.width, h: r.height }; };
      const start = at(main.querySelector("[data-start]")!), slot = at(main.querySelector("[data-end]")!);
      const side = wide ? Math.max(34, (box.width - 1180) / 2 + 10) : 17;
      let x = start.x + start.w / 2, y = start.y + start.h * 0.8234;
      let d = `M${x} ${y}`;
      const stops: Stop[] = [];
      const bendTo = (nx: number, ny: number) => { const m = (y + ny) / 2; d += `C${x} ${m} ${nx} ${m} ${nx} ${ny}`; x = nx; y = ny; };
      main.querySelectorAll<HTMLElement>("[data-stop]").forEach((el) => {
        const s = at(el), flip = wide && el.dataset.side === "right";
        bendTo(flip ? box.width - side : side, s.y + (wide ? 84 : 52));
        if (el.dataset.stop) stops.push({ x, y, label: el.dataset.stop, flip });
        y = s.y + s.h - (wide ? 70 : 30);
        d += `L${x} ${y}`;
      });
      bendTo(slot.x + slot.w / 2, slot.y + 4);
      setPlan({ d, stops, h: box.height, dark: at(main.querySelector(".carbon")!).y });
    };
    const watch = new ResizeObserver(lay);
    watch.observe(main);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const path = ink.current;
    if (!path || !plan) return;
    const total = path.getTotalLength(), count = 240;
    const heights = Array.from({ length: count + 1 }, (_, i) => path.getPointAtLength((total * i) / count).y);
    path.style.strokeDasharray = `${total}`;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const reach = innerHeight * 0.62 - path.ownerSVGElement!.getBoundingClientRect().y;
      const atEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 40;
      let i = heights.findIndex((y) => y > reach);
      if (i < 0 || atEnd || calm()) i = count;
      const from = heights[Math.max(0, i - 1)], span = heights[i] - from || 1;
      const exact = i === count ? count : Math.max(0, i - 1 + Math.min(1, Math.max(0, (reach - from) / span)));
      path.style.strokeDashoffset = `${total * (1 - exact / count)}`;
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [plan]);

  return (
    <svg ref={svg} className="thread" height={plan?.h ?? 0} aria-hidden="true">
      {plan && (
        <>
          {/* The line turns light where it enters the dark section. */}
          <linearGradient id="thread" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={plan.h}>
            <stop offset={plan.dark / plan.h} stopColor="#2a3192" /><stop offset={plan.dark / plan.h} stopColor="#f8e58c" />
          </linearGradient>
          <path d={plan.d} className="thread-base" />
          <path ref={ink} d={plan.d} className="thread-ink" />
          {plan.stops.map((s) => (
            <g key={s.label}>
              <circle cx={s.x} cy={s.y} r="5" />
              <text x={s.x + (s.flip ? -15 : 15)} y={s.y + 5} textAnchor={s.flip ? "end" : "start"}>{s.label}</text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
