import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const TextAnimation = () => {
  const frame = useCurrentFrame();
  // 32–41s (frame 960–1230): panel fades in 960–1050f
  // Each character reveals every 15 frames starting at 960
  const panelOpacity = interpolate(frame, [960, 1050], [0, 1]);

  const word = "ReGlow";
  const chars = word.split("").map((char, i) => {
    const start = 960 + i * 15;
    const opacity = interpolate(frame, [start, start + 30], [0, 1]);
    return (
      <span
        key={i}
        style={{
          opacity,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 72,
          fontWeight: 900,
          letterSpacing: -2,
          color: i % 2 === 0 ? ReGlowColors.Accent : ReGlowColors.OnDark,
          filter: i % 2 === 0 ? "drop-shadow(0 0 12px rgba(183,148,255,0.45))" : "none",
          display: "inline-block",
        }}
      >
        {char}
      </span>
    );
  });

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.PreviewBg }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.Panel,
          borderBottom: `1px solid ${ReGlowColors.Line}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: ReGlowColors.OnDark, letterSpacing: -0.5 }}>
          Text
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: panelOpacity,
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>{chars}</div>

        <div style={{ fontSize: 16, fontWeight: 700, color: ReGlowColors.OnDarkDim }}>
          Per-character styling · fonts · text effects · path animation
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          opacity: panelOpacity,
        }}
      >
        {[
          { label: "Fonts", color: ReGlowColors.Accent },
          { label: "Per-char", color: ReGlowColors.Cool },
          { label: "Effects", color: ReGlowColors.Gold },
          { label: "Animate", color: ReGlowColors.HomeAccent },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              padding: "8px 16px",
              background: ReGlowColors.Button,
              border: `1px solid ${ReGlowColors.Line}`,
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 700,
              color: ReGlowColors.OnDark,
              boxShadow: `0 2px 8px ${ReGlowColors.BlackAlpha70}`,
            }}
          >
            {c.label}
          </div>
        ))}
      </div>
    </Abs>
  );
};
