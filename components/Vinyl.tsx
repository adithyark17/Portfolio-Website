"use client";
import { useState } from "react";

/* Accepts any YouTube video or playlist link. */
function player(link: string) {
  const url = new URL(link), list = url.searchParams.get("list");
  const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  return `https://www.youtube-nocookie.com/embed/${id ?? "videoseries"}?autoplay=1${list ? `&list=${list}` : ""}`;
}

/* A record that slides out, spins and plays. Nothing loads from YouTube until it is clicked. */
export default function Vinyl({ link, note }: { link: string; note?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`vinyl${on ? " playing" : ""}`}>
      <button onClick={() => setOn(!on)}>
        <svg viewBox="0 0 330 160" aria-hidden="true">
          <g className="disc">
            <g className="spin">
              <circle cx="84" cy="80" r="72" fill="#1f2463" />
              {[62, 54, 46, 38].map((r) => <circle key={r} cx="84" cy="80" r={r} fill="none" stroke="#fcfcfa" strokeOpacity="0.22" />)}
              <path d="M84 14a66 66 0 0 1 47 19L107 57a33 33 0 0 0-23-10zM84 146a66 66 0 0 1-47-19l24-24a33 33 0 0 0 23 10z" fill="#fcfcfa" opacity="0.14" />
              <circle cx="84" cy="80" r="25" fill="#f8e58c" />
              <path d="M70 70h28M75 91h18" stroke="#1f2463" strokeWidth="3" strokeLinecap="round" />
              <circle cx="84" cy="80" r="3.5" fill="#fcfcfa" />
            </g>
          </g>
          <rect x="4" y="4" width="152" height="152" rx="3" fill="#f8e58c" />
          <g fill="none" stroke="#2a3192" strokeWidth="1.2">
            {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx="80" cy="80" rx="56" ry="23" transform={`rotate(${i * 10} 80 80)`} />)}
          </g>
        </svg>
        <b>{on ? "Lift the needle" : "Play what I'm playing"}</b>
      </button>
      {on && <iframe src={player(link)} title="What I'm playing, on YouTube" allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
      {note && <small>{note}</small>}
    </div>
  );
}
