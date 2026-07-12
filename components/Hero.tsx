"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { heroStats, heroSub, heroWords, site, type Stat } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { openPalette } from "./CommandPalette";
import Magnetic from "./Magnetic";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/* -------- typewriter cycle: type → hold → backspace → next -------- */
function useTypewriter(words: string[], disabled: boolean) {
  // always start empty so server and client HTML agree; reduced-motion
  // users get the first word set post-hydration instead of the cycle
  const [text, setText] = useState("");

  useEffect(() => {
    if (disabled) {
      setText(words[0]);
      return;
    }
    let word = 0;
    let len = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[word];
      len += deleting ? -1 : 1;
      setText(current.slice(0, len));

      let delay = deleting ? 45 : 75;
      if (!deleting && len === current.length) {
        deleting = true;
        delay = 1600; // hold the full word
      } else if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [words, disabled]);

  return text;
}

/* -------- count-up stat -------- */
function StatBlock({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const format = (n: number) => `${stat.prefix ?? ""}${Math.round(n).toLocaleString("en-US")}${stat.suffix ?? ""}`;
  const [display, setDisplay] = useState(format(0));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(format(stat.value));
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.4,
      delay: index * 0.07,
      ease: EASE_OUT_EXPO,
      onUpdate: (v) => setDisplay(format(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <div className="border-l border-hairline pl-4">
      <span ref={ref} className="block font-mono text-2xl font-bold text-ink sm:text-3xl">
        {display}
      </span>
      <span className="mt-1 block text-sm text-dim">{stat.label}</span>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(heroWords, !!reduce);

  // identical props shape on server and client; reduced motion → instant
  const lineReveal = (i: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.1 + i * 0.12 },
  });

  return (
    <section id="top" className="container-site pb-20 pt-24 sm:pt-32">
      <motion.p className="label" {...lineReveal(0)}>
        {site.role} · {site.location}
      </motion.p>

      <motion.h1
        className="mt-6 font-mono font-extrabold leading-[1.02] tracking-[-0.03em] text-ink"
        style={{ fontSize: "var(--fs-hero)" }}
        {...lineReveal(1)}
      >
        I build{" "}
        <span className="block min-h-[1.1em] text-signal sm:inline">
          {typed}
          <span className="caret" aria-hidden="true">
            ▍
          </span>
        </span>
      </motion.h1>

      <motion.p
        className="mt-8 max-w-2xl text-lg leading-relaxed text-dim"
        {...lineReveal(2)}
      >
        {heroSub}
      </motion.p>

      <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...lineReveal(3)}>
        <Magnetic>
          <a
            href="#build"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("build");
            }}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 font-mono text-sm font-bold text-bg transition-opacity hover:opacity-90"
            data-cursor="dive in ↓"
          >
            see the work →
          </a>
        </Magnetic>
        <button
          onClick={openPalette}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-6 py-3 font-mono text-sm text-dim transition-colors hover:border-hairline-strong hover:text-ink"
        >
          <span className="text-signal">⌘K</span> jump anywhere
        </button>
      </motion.div>

      <motion.dl
        className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4"
        {...lineReveal(4)}
      >
        {heroStats.map((s, i) => (
          <StatBlock key={s.label} stat={s} index={i} />
        ))}
      </motion.dl>
    </section>
  );
}
