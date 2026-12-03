import { ImageResponse } from "next/og";

export const socialSize = { width: 1200, height: 630 };

export function socialImage(title: string, label: string, ground = "#243126") {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "66px 76px", background: ground, color: "#f5f2eb", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Arial, sans-serif", fontSize: 25, letterSpacing: 2 }}>
        <span>ADHVAID MV.</span><span>BRAND STRATEGY &amp; MARKETING</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "Arial, sans-serif", fontSize: 23, letterSpacing: 3, textTransform: "uppercase", color: "#cbd0c3" }}>{label}</div>
        <div style={{ fontSize: title.length > 42 ? 75 : 91, lineHeight: 1.05, letterSpacing: -3, maxWidth: 1050, marginTop: 23 }}>{title}</div>
      </div>
      <div style={{ display: "flex", width: "100%", borderTop: "1px solid #ffffff55", paddingTop: 24, fontFamily: "Arial, sans-serif", fontSize: 22 }}>Independent portfolio · adhvaid-portfolio.vercel.app</div>
    </div>,
    socialSize,
  );
}
