import { ImageResponse } from "next/og";
import { rosette, shapeFor, toPath } from "./rosette";

export const size = { width: 1200, height: 630 };

export function share(title: string, ground: string, seed = 5) {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><path d="${toPath(rosette(shapeFor(seed), 640, 0, 200))}" fill="none" stroke="#2a3192" stroke-width=".7"/></svg>`;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: ground, color: "#1c1b45", padding: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={640} height={640} src={`data:image/svg+xml;base64,${Buffer.from(art).toString("base64")}`} style={{ position: "absolute", right: -130, top: -5 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ fontSize: 68, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30 }}>Adi Rajesh</div>
        </div>
      </div>
    ),
    size,
  );
}
