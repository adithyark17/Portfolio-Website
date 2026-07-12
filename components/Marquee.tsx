import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {marqueeItems.map((item, i) => (
        <li key={i} className="flex items-center whitespace-nowrap px-5 py-3">
          <span
            className={`font-mono text-sm ${
              i === 0 ? "font-bold text-ink" : "text-dim"
            }`}
          >
            {item}
          </span>
          <span className="ml-10 text-mute" aria-hidden="true">
            ·
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden border-y border-hairline bg-elev">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
