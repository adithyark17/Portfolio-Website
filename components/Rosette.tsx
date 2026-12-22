"use client";
import { useEffect, useRef } from "react";
import { rosette, shapeFor } from "@/lib/rosette";
import { calm, visit } from "@/lib/visit";

/* One closed line that draws itself once, then leans gently towards the pointer. */
export default function Rosette({ animate = false, color, className }: { animate?: boolean; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const shape = shapeFor(visit().seed), still = !animate || calm();
    let frame = 0, begun = 0, bend = 0, goal = 0, shown = still ? 1 : 0;
    const paint = () => {
      const size = canvas.clientWidth, ratio = Math.min(devicePixelRatio, 2);
      if (!size) return;
      if (canvas.width !== Math.round(size * ratio)) canvas.width = canvas.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = color ?? getComputedStyle(canvas).color;
      ctx.lineWidth = size > 300 ? 0.7 : 0.45;
      const points = rosette(shape, size, bend, 200), until = Math.floor(points.length * shown);
      ctx.beginPath();
      for (let i = 0; i < until; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.stroke();
    };
    const tick = (now: number) => {
      begun ||= now;
      const t = Math.min(1, (now - begun) / 2200);
      shown = Math.max(shown, 1 - (1 - t) ** 3);
      bend += (goal - bend) * 0.08;
      paint();
      frame = t < 1 || Math.abs(goal - bend) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const away = Math.hypot(e.clientX - box.x - box.width / 2, e.clientY - box.y - box.height / 2) / box.width;
      goal = Math.max(0, 1 - away) * 0.09;
      frame ||= requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(paint);
    size.observe(canvas);
    if (still) paint();
    else {
      frame = requestAnimationFrame(tick);
      addEventListener("pointermove", move, { passive: true });
    }
    return () => { cancelAnimationFrame(frame); size.disconnect(); removeEventListener("pointermove", move); };
  }, [animate, color]);
  return <canvas ref={ref} className={`rosette ${className ?? ""}`} aria-hidden="true" />;
}
