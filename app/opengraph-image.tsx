import { ImageResponse } from "next/og";

export const alt = "Kartikey Panchal — Senior Product Designer II, Enterprise SaaS and Human × AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Shared card for every route: the positioning line set the way the hero sets it. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: 72, background: "#f5f5f7", color: "#181617",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, textTransform: "uppercase" }}>
          Kartikey Panchal
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, letterSpacing: -3, maxWidth: 980 }}>
            Designing meaningful digital experiences at the intersection of Human × AI.
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 26, color: "#606060" }}>
            Senior Product Designer II · 9+ years · Enterprise SaaS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
