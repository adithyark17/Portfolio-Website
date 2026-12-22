"use client";
import { useState } from "react";
import { site, type Entry } from "@/lib/content";
import Piece from "./pieces";

export default function Statement({ entries }: { entries: Entry[] }) {
  const [kind, setKind] = useState<string>("Everything");
  const kinds = ["Everything", ...new Set(entries.map((e) => e.kind))];
  return (
    <>
      <div className="filters" role="group" aria-label="Show">
        {kinds.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}
      </div>
      <div className="entries">
        {entries.filter((e) => kind === "Everything" || e.kind === kind).map((e) => (
          <details key={e.what} className={e.draft ? "pending" : ""} open={!!e.piece}>
            <summary><span className="what">{e.what}</span><span className="kind">{e.kind}</span><span className="amount">{e.amount}</span></summary>
            <div>
              {e.piece && <Piece name={e.piece} />}
              {(e.draft || !e.piece) && <p>{e.draft && "Adi to fill in: "}{e.story}</p>}
              {!e.draft && !e.piece && <a href={`mailto:${site.email}?subject=${encodeURIComponent(`I'd like to dispute: ${e.what}`)}`}>Dispute this transaction</a>}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
