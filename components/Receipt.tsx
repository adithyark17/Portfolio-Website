"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { rosette, shapeFor } from "@/lib/rosette";
import { cities, overlap } from "@/lib/time";
import { useMounted, visit } from "@/lib/visit";
import Rosette from "./Rosette";

const stops: [string, string][] = [["work", "The work"], ["demo", "Pay twice"], ["stage", "On stage"], ["hire", "Work with me"]];
const hours = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)} ${n === 1 ? "hour" : "hours"}`;
const clock = (s: number) => `${Math.floor(s / 60)} min ${s % 60} sec`;

export default function Receipt() {
  const ready = useMounted();
  return ready ? <Printed /> : <div className="receipt" aria-hidden="true" />;
}

function Printed() {
  const [now, setNow] = useState(() => new Date());
  const [zone, setZone] = useState(() => { const here = Intl.DateTimeFormat().resolvedOptions().timeZone; return here === "Asia/Calcutta" ? "Asia/Kolkata" : here; });
  const [read, setRead] = useState<string[]>([]), [copied, setCopied] = useState("");
  const { seed, start } = visit();

  useEffect(() => {
    const beat = setInterval(() => setNow(new Date()), 1000);
    const eye = new IntersectionObserver((seen) => {
      const ids = seen.filter((s) => s.isIntersecting).map((s) => s.target.id);
      if (ids.length) setRead((r) => [...new Set([...r, ...ids])]);
    }, { rootMargin: "-40% 0px -40% 0px" });
    stops.forEach(([id]) => { const el = document.getElementById(id); if (el) eye.observe(el); });
    return () => { clearInterval(beat); eye.disconnect(); };
  }, []);

  const known = cities.some(([, z]) => z === zone);
  const list: [string, string][] = known ? cities : [[/^(UTC|GMT|Etc\/.*)$/.test(zone) ? "Parts unknown" : zone.split("/").pop()!.replaceAll("_", " "), zone], ...cities];
  const city = list.find(([, z]) => z === zone)![0];
  const shared = overlap(zone, now);
  const verdict = shared >= 4 ? "Plenty for working together live." : shared >= 1 ? "Enough for a daily call." : "None in office hours, so one of us takes an early or late call.";
  const day = now.toLocaleDateString("en-GB", { timeZone: zone, day: "numeric", month: "long", year: "numeric" });
  const hour = now.toLocaleTimeString("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" });
  const spent = clock(Math.max(0, Math.round((now.getTime() - start) / 1000)));
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("I read the receipt")}&body=${encodeURIComponent(`Hi Adi,\n\nWe're in ${city} and we're working on `)}`;

  const save = async () => {
    await document.fonts.ready;
    const c = document.createElement("canvas"), g = c.getContext("2d")!, face = getComputedStyle(document.body).fontFamily;
    c.width = 1080; c.height = 1350;
    g.fillStyle = "#1f2463"; g.fillRect(0, 0, 1080, 1350);
    g.fillStyle = "#fcfcfa"; g.fillRect(190, 90, 700, 1170);
    g.save(); g.translate(390, 130); g.strokeStyle = "#2a3192"; g.lineWidth = 0.6; g.beginPath();
    rosette(shapeFor(seed), 300).forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); g.restore();
    const put = (text: string, x: number, y: number, font: string, align: CanvasTextAlign = "left") => { g.font = `${font} ${face}`; g.textAlign = align; g.fillStyle = "#1c1b45"; g.fillText(text, x, y); };
    put("Receipt for one visit", 540, 505, "600 46px", "center");
    put(`${day}, ${hour}`, 540, 550, "400 26px", "center");
    const lines: [string, string][] = [["Visitor from", city], ["Time spent", spent], ...stops.map(([id, name]): [string, string] => [name, read.includes(id) ? "Read" : "Skipped"]), ["Shared hours with Adi", hours(shared)], ["Amount due", "One email"]];
    lines.forEach(([a, b], i) => { const y = 640 + i * 62, w = i > lines.length - 2 ? "600" : "400"; put(a, 240, y, `${w} 30px`); put(b, 840, y, `${w} 30px`, "right"); });
    put(location.host, 540, 1210, "400 24px", "center");
    const link = document.createElement("a");
    link.download = "receipt-adi-rajesh.png"; link.href = c.toDataURL("image/png"); link.click();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied("Copied"); } catch { setCopied("Copy it from here:"); }
    setTimeout(() => setCopied(""), 4000);
  };

  return (
    <div className="settle">
      <div className="receipt">
        <Rosette />
        <h3>Receipt for one visit</h3>
        <p className="when">{day}, {hour}</p>
        <dl>
          <div><dt><label htmlFor="city">Visitor from</label></dt><dd><select id="city" value={zone} onChange={(e) => setZone(e.target.value)}>{list.map(([n, z]) => <option key={z} value={z}>{n}</option>)}</select></dd></div>
          <div><dt>Time spent</dt><dd>{spent}</dd></div>
          {stops.map(([id, name]) => <div key={id} className={read.includes(id) ? "" : "quiet"}><dt>{name}</dt><dd>{read.includes(id) ? "Read" : "Skipped"}</dd></div>)}
          <div><dt>Shared hours with Adi</dt><dd>{hours(shared)}</dd></div>
          <div className="due"><dt>Amount due</dt><dd>One email</dd></div>
        </dl>
        <button className="save" onClick={save}>Save this receipt</button>
        <small>The pattern was picked when you arrived. Nothing here leaves your browser.</small>
      </div>
      <div className="after">
        <h2>Settle up with an email</h2>
        <p>Working nine to six in {city} and Hyderabad, we share {hours(shared)}. {verdict}</p>
        <p className="actions">
          <a className="button" href={site.booking ?? mail}>{site.booking ? "Book a call" : "Write to me"}</a>
          <button className="button plain" onClick={copy}>{copied || "Copy my address"}</button>
        </p>
        <p className="links">
          <span>{site.email}</span>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.github}>GitHub</a>
          {site.resume && <a href={site.resume}>Résumé</a>}
        </p>
      </div>
    </div>
  );
}
