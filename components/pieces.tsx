"use client";
import { useEffect, useRef, useState } from "react";
import { dilemma, film, site, wallet } from "@/lib/content";

/* Cards tucked in a wallet. Pick one to pull it out and read the back. */
function Wallet() {
  const [out, setOut] = useState<number | null>(null);
  return (
    <div className="wallet">
      {wallet.cards.map((c, i) => (
        <button key={c.name} className={`tone${i % 3}${out === i ? " out" : ""}`} style={{ top: `${i * 13}%` }} aria-pressed={out === i} aria-label={out === i ? `${c.name}. ${c.why} Best use: ${c.best}. Put it back` : `${c.name}, pull it out`} onClick={() => setOut(out === i ? null : i)}>
          <span className="front"><b>{c.name}</b></span>
          <span className="back"><span>{c.why}</span><span><i>Best use</i> {c.best}</span></span>
        </button>
      ))}
      <div className="pocket"><span>{out === null ? "Pull out a card" : "Tap it again to put it back"}</span></div>
    </div>
  );
}

const stamp = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}:${String(Math.floor((s % 1) * 24)).padStart(2, "0")}`;

/* An edit you can scrub. With no footage yet it shows the countdown from the head of a film reel. */
function Edit() {
  const [at, setAt] = useState(0), video = useRef<HTMLVideoElement>(null);
  const index = film.cuts.findLastIndex((c) => c.at <= at), cut = film.cuts[index];
  const end = (i: number) => film.cuts[i + 1]?.at ?? film.length;
  useEffect(() => { if (video.current) video.current.currentTime = at; }, [at]);
  const turn = (at % 1) * Math.PI * 2, x = 160 + 200 * Math.sin(turn), y = 90 - 200 * Math.cos(turn);
  return (
    <div className="edit">
      <div className="screen">
        {film.src ? <video ref={video} src={film.src} muted playsInline preload="auto" /> : (
          <svg viewBox="0 0 320 180" aria-hidden="true">
            {turn > 0 && <path d={`M160 90V-110A200 200 0 ${turn > Math.PI ? 1 : 0} 1 ${x} ${y}z`} fill="#2a3192" />}
            <path d={`M160 0v180M0 90h320M160 90L${x} ${y}`} stroke="#fcfcfa" strokeWidth="1.5" opacity="0.55" />
            <circle cx="160" cy="90" r="72" fill="none" stroke="#fcfcfa" strokeWidth="2.5" /><circle cx="160" cy="90" r="62" fill="none" stroke="#fcfcfa" strokeWidth="2.5" />
            <text x="160" y="122" textAnchor="middle" fill="#fcfcfa">{Math.max(1, Math.ceil(film.length - at))}</text>
          </svg>
        )}
      </div>
      <div className="timeline">
        <div aria-hidden="true">
          {film.cuts.map((c, i) => <i key={c.at} className={i === index ? "on" : ""} style={{ flexGrow: end(i) - c.at }}>{i + 1}</i>)}
          <b style={{ left: `${(at / film.length) * 100}%` }} />
        </div>
        <input type="range" aria-label="Playhead" min={0} max={film.length} step={1 / 24} value={at} aria-valuetext={`${stamp(at)}, ${cut.title}`} onChange={(e) => setAt(+e.target.value)} />
      </div>
      <p><span className="time">{stamp(at)}</span><b>{cut.title}</b> {cut.note}</p>
    </div>
  );
}

/* One question, two sides. The choice stays in the browser unless they email it. */
function Dilemma() {
  const [side, setSide] = useState<number | null>(null);
  const mail = side === null ? "" : `mailto:${site.email}?subject=${encodeURIComponent(dilemma.question)}&body=${encodeURIComponent(`Hi Adi,\n\nI picked "${dilemma.sides[side]}", because `)}`;
  return (
    <div className="dilemma">
      <p className="ask">{dilemma.question}</p>
      <div role="group" aria-label="Pick a side">
        {dilemma.sides.map((s, i) => <button key={s} aria-pressed={side === i} className={side === null || side === i ? "" : "lost"} onClick={() => setSide(i)}>{s}</button>)}
      </div>
      <div className="take" aria-live="polite">
        {side === null ? <p>Pick a side to see mine.</p> : <><p>{dilemma.take}</p><a href={mail}>Argue your side</a></>}
      </div>
    </div>
  );
}

const pieces = { wallet: Wallet, edit: Edit, dilemma: Dilemma };
export default function Piece({ name }: { name: keyof typeof pieces }) {
  const Show = pieces[name];
  return <Show />;
}
