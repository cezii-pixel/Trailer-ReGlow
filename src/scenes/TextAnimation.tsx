import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 32-41s — ReGlow text: per-character styling, fonts, text effects animation
export const TextAnimation = ({ frame }: { frame: number }) => {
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
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: -2,
          color: i % 2 === 0 ? ReGlowColors.Accent : ReGlowColors.TextPrimary,
          filter: i % 2 === 0 ? "drop-shadow(0 0 12px rgba(0,255,136,0.45))" : "none",
          display: "inline-block",
        }}
      >
        {char}
      </span>
    );
  });

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.BgDark }}>
      {/* Top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.BgDark,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ReGlowColors.TextPrimary,
            fontSize: 24,
          }}
        >
          ←
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: ReGlowColors.TextPrimary }}>
          Teks
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ReGlowColors.TextSecondary,
            fontSize: 24,
          }}
        >
          🔍
        </div>
      </div>

      {/* Preview with animated text */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 0,
          right: 0,
          height: "40%",
          background: ReGlowColors.BgPanel,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: panelOpacity,
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>{chars}</div>
      </div>

      {/* Text style chips */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 8,
          padding: "0 16px",
          opacity: panelOpacity,
        }}
      >
        {[
          { label: "Fonts", color: ReGlowColors.Accent },
          { label: "Per-char", color: ReGlowColors.TextSecondary },
          { label: "Efek", color: ReGlowColors.TextSecondary },
          { label: "Animate", color: ReGlowColors.TextSecondary },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              padding: "8px 16px",
              background: c.color === ReGlowColors.Accent ? ReGlowColors.Accent : ReGlowColors.BgInput,
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              color: c.color === ReGlowColors.Accent ? "#000" : ReGlowColors.TextPrimary,
            }}
          >
            {c.label}
          </div>
        ))}
      </div>

      {/* Right panel */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          right: 0,
          width: 80,
          bottom: 100,
          background: ReGlowColors.BgPanel,
          borderLeft: `1px solid ${ReGlowColors.Border}`,
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          opacity: panelOpacity,
        }}
      >
        {[
          { icon: "↔", label: "Pindahkan" },
          { icon: "↻", label: "Putar" },
          { icon: "↔", label: "Ukur" },
          { icon: "↕", label: "Kondongkan" },
          { icon: "✒", label: "Alat Pena" },
          { icon: "🔠", label: "Teks" },
          { icon: "📏", label: "Takar" },
        ].map((item, i) => (
          <div
            key={item.label}
            style={{
              height: 36,
              background: i === 5 ? ReGlowColors.Accent : ReGlowColors.BgInput,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: i === 5 ? "#000" : ReGlowColors.TextPrimary,
              fontSize: 11,
              fontWeight: 700,
              gap: 6,
            }}
          >
            <div style={{ fontSize: 14 }}>{item.icon}</div>
            <div>{item.label}</div>
          </div>
        ))}
      </div>
    </Abs>
  );
};
