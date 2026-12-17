import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const Export = () => {
  const frame = useCurrentFrame();
  // 50–59s (frame 1500–1770): cards fade in 1500–1590f, progress 1530–1620f
  const cardOpacity = interpolate(frame, [1500, 1590], [0, 1]);
  const progress = interpolate(frame, [1530, 1620], [0, 1]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.HomeBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.HomeBg,
          borderBottom: `1px solid ${ReGlowColors.HomeLine}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: ReGlowColors.HomeInk, letterSpacing: -0.5 }}>
          Export
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 90,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, color: ReGlowColors.HomeInk, textAlign: "center" }}>
          Export without watermark
        </div>
        <div style={{ fontSize: 15, color: ReGlowColors.HomeMid, textAlign: "center", maxWidth: 500 }}>
          MP4 · MOV · WebM · GIF · PNG sequence · project bundles. <br />
          Lands in DCIM/ReGlow & Documents/ReGlow — no watermark, no subscription.
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 20 }}>
          {["MP4", "MOV", "WebM", "GIF", "PNG sequence", "Project bundle"].map((fmt) => (
            <div
              key={fmt}
              style={{
                padding: "8px 16px",
                background: ReGlowColors.Card,
                border: `1px solid ${ReGlowColors.HomeLine}`,
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 700,
                color: ReGlowColors.HomeInk,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              {fmt}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 80,
          right: 80,
          opacity: cardOpacity,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, fontWeight: 700, color: ReGlowColors.HomeMid }}>
          <span>Rendering</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div style={{ height: 10, background: ReGlowColors.HomeLine, borderRadius: 5, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              background: ReGlowColors.HomeAccent,
              borderRadius: 5,
              boxShadow: `0 0 12px ${ReGlowColors.HomeAccent}`,
            }}
          />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: ReGlowColors.HomeMid }}>
          Saved to DCIM/ReGlow · no watermark
        </div>
      </div>
    </Abs>
  );
};
