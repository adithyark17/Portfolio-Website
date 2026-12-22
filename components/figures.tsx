"use client";
import { useState } from "react";

const count = (n: number) => n.toLocaleString("en-US");

function Migration() {
  const [moved, setMoved] = useState(6);
  const wave = Math.min(6, 30 - moved);
  return (
    <>
      <div className="keys"><span><i />Old processor <b>{count((30 - moved) * 1000)}</b></span><span><i className="on" />New processor <b>{count(moved * 1000)}</b></span></div>
      <div className="batches" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => <i key={i} className={i < moved ? "on" : ""} />)}
      </div>
      <p aria-live="polite">{moved === 0 ? "Everyone is where they started." : moved === 30 ? "Everyone has moved, and nobody noticed." : `${count(moved * 1000)} merchants moved. If something looks wrong, only the last group goes back.`}</p>
      <div className="actions">
        <button className="button" disabled={!wave} onClick={() => setMoved(moved + wave)}>Move the next group</button>
        <button className="button plain" disabled={!moved} onClick={() => setMoved(Math.max(0, moved - 6))}>Send one back</button>
      </div>
      <small>Each square is 1,000 merchants. Group sizes are made up.</small>
    </>
  );
}

function Exports() {
  const [rows, setRows] = useState(8000);
  const lost = Math.max(0, rows - 1500);
  return (
    <>
      <label className="slider">
        <span>Records to export <output>{count(rows)}</output></span>
        <input type="range" min={500} max={20000} step={500} value={rows} onChange={(e) => setRows(+e.target.value)} />
      </label>
      <div className="lane">
        <h4>Asking the same thing again and again</h4>
        <div className="track"><i style={{ width: `${(Math.min(rows, 1500) / 20000) * 100}%` }} /><b style={{ left: "7.5%" }} /></div>
        <p>{lost ? `Stops at 1,500. The other ${count(lost)} are out of reach.` : "Fits, just about."}</p>
      </div>
      <div className="lane">
        <h4>Asking once</h4>
        <div className="track"><i style={{ width: `${(rows / 20000) * 100}%` }} /></div>
        <p>All {count(rows)}, in one file.</p>
      </div>
    </>
  );
}

const spans = [
  { name: "Portal", from: 0, to: 100, note: "The merchant clicks once and waits 1.9 seconds." },
  { name: "Payments", from: 6, to: 94, note: "Passes the request on. Its own work takes very little time." },
  { name: "Disputes", from: 14, to: 27, note: "Answers quickly." },
  { name: "Reporting", from: 30, to: 90, note: "Here it is. One slow query takes most of the wait." },
];
const logs = ["Reporting  query started", "Payments   request received", "Disputes   200 OK", "Portal     loading", "Payments   200 OK", "Reporting  query finished"];

function Monitoring() {
  const [traced, setTraced] = useState(true), [pick, setPick] = useState(3);
  return (
    <>
      <div className="switch" role="group" aria-label="View">
        <button aria-pressed={!traced} onClick={() => setTraced(false)}>Logs only</button>
        <button aria-pressed={traced} onClick={() => setTraced(true)}>Full trace</button>
      </div>
      {traced ? (
        <div className="spans">
          {spans.map((s, i) => (
            <button key={s.name} aria-pressed={pick === i} onClick={() => setPick(i)}>
              <span>{s.name}</span>
              <span className="track"><i style={{ marginLeft: `${s.from}%`, width: `${s.to - s.from}%` }} /></span>
            </button>
          ))}
          <p aria-live="polite">{spans[pick].note}</p>
        </div>
      ) : (
        <div className="logs"><ul>{logs.map((l) => <li key={l}>{l}</li>)}</ul><p>So which one was slow?</p></div>
      )}
      <small>Service names and timings are made up.</small>
    </>
  );
}

const deposits = [
  { day: "Mon 3", gross: 4200, card: 105, bank: 0 },
  { day: "Tue 4", gross: 2650, card: 48, bank: 9 },
  { day: "Wed 5", gross: 5120, card: 121, bank: 6 },
  { day: "Thu 6", gross: 1980, card: 0, bank: 15 },
];

function Portal() {
  const [on, setOn] = useState([true, true, true, false]);
  const sum = (key: "gross" | "card" | "bank") => deposits.reduce((t, d, i) => t + (on[i] ? d[key] : 0), 0);
  const gross = sum("gross"), card = sum("card"), bank = sum("bank");
  return (
    <>
      <p className="lead">Add a day&apos;s deposit to the statement.</p>
      <div className="days">
        {deposits.map((d, i) => (
          <button key={d.day} aria-pressed={on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>
            {d.day}<b>${count(d.gross)}</b>
          </button>
        ))}
      </div>
      <dl className="sums" aria-live="polite">
        <div><dt>Deposits</dt><dd>${count(gross)}</dd></div>
        <div><dt>Card fees</dt><dd>-${count(card)}</dd></div>
        <div><dt>Bank transfer fees</dt><dd>-${count(bank)}</dd></div>
        <div><dt>Paid to merchant</dt><dd>${count(gross - card - bank)}</dd></div>
      </dl>
      <small>Amounts are made up.</small>
    </>
  );
}

const all = { migration: Migration, monitoring: Monitoring, exports: Exports, portal: Portal };
export default function Figure({ name }: { name: keyof typeof all }) {
  const Body = all[name];
  return <div className="figure"><Body /></div>;
}
