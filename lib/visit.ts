"use client";
import { useSyncExternalStore } from "react";

/* One number per visit. It decides the pattern in the hero and on the receipt. Never leaves the browser. */
let current: { seed: number; start: number } | undefined;

export function visit() {
  if (current) return current;
  try {
    const saved = JSON.parse(sessionStorage.getItem("visit") ?? "null");
    if (Number.isFinite(saved?.seed) && Number.isFinite(saved?.start)) return (current = saved);
  } catch {}
  const start = Date.now();
  current = { seed: Math.floor(start / 1000) % 1000003, start };
  try {
    sessionStorage.setItem("visit", JSON.stringify(current));
  } catch {}
  return current!;
}

const never = () => () => {};
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
