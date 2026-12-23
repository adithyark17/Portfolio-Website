"use client";
import { useEffect, useRef, useState } from "react";

type Row = { id: number; text: string; charged: boolean };

/* A pretend checkout that shows why pressing Pay twice should cost you once. */
export default function PayTwice() {
  const [safe, setSafe] = useState(true), [rows, setRows] = useState<Row[]>([]), [busy, setBusy] = useState(false);
  const timer = useRef(0), next = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const charged = rows.filter((r) => r.charged).length;
  const pay = () => {
    if (rows.length >= 6) return;
    const repeat = rows.length > 0, charge = !safe || !repeat;
    setRows([...rows, { id: next.current++, charged: charge, text: charge ? (repeat ? "Charged again" : "Charged") : "Seen this one. Nothing charged." }]);
    setBusy(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setBusy(false), 900);
  };
  const reset = (to = safe) => { setSafe(to); setRows([]); setBusy(false); };
  return (
    <div className="paytwice">
      <div className="till">
        <p>One coffee<b>$4.00</b></p>
        <button className="button" onClick={pay}>{busy ? "Paying… press it again" : rows.length ? "Pay $4.00 again" : "Pay $4.00"}</button>
        <label className="toggle">
          <input type="checkbox" checked={safe} onChange={(e) => reset(e.target.checked)} />
          <span>Protect against double payments</span>
        </label>
      </div>
      <div className="tape" aria-live="polite">
        {rows.length ? (
          <ol>{rows.map((r) => <li key={r.id} className={r.charged ? "" : "quiet"}><span>{r.text}</span><b>{r.charged ? "$4.00" : "$0.00"}</b></li>)}</ol>
        ) : <p>Press Pay. Then press it again, like you do when the page is slow.</p>}
        {rows.length > 0 && (
          <footer>
            <span>You paid<b className={charged > 1 ? "wrong" : ""}>${(charged * 4).toFixed(2)}</b></span>
            <button onClick={() => reset()}>Start over</button>
          </footer>
        )}
      </div>
    </div>
  );
}
