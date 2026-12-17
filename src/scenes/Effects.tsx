import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 23-32s — ReGlow effects: header, preview, effect controls panel, right nav
export const Effects = ({ frame }: { frame: number }) => {
  const cardOpacity = interpolate(frame, [690, 780], [0, 1]);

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
          Efek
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

      {/* Preview */}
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
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 15, color: ReGlowColors.TextMuted }}>
          Preview — object with glow effect
        </div>
      </div>

      {/* Effect controls */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: 0,
          right: 0,
          height: 160,
          background: ReGlowColors.BgPanel,
          borderBottom: `1px solid ${ReGlowColors.Border}`,
          padding: 16,
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: ReGlowColors.TextPrimary, marginBottom: 12 }}>
          Goyang Teks
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: ReGlowColors.TextSecondary }}>{"Jumlah"}</div>
          <div style={{ fontSize: 12, color: ReGlowColors.TextPrimary }}>{"4.0"}</div>
        </div>
        <div
          style={{
            height: 6,
            background: ReGlowColors.BgInput,
            borderRadius: 3,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              height: "100%",
              width: "60%",
              background: ReGlowColors.Accent,
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: ReGlowColors.TextSecondary }}>{"Kecepatan"}</div>
          <div style={{ fontSize: 12, color: ReGlowColors.TextPrimary }}>{"24.0/s"}</div>
        </div>
        <div
          style={{
            height: 6,
            background: ReGlowColors.BgInput,
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "40%",
              background: ReGlowColors.Accent,
            }}
          />
        </div>
      </div>

      {/* Preset dropdown */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          left: 16,
          right: 16,
          height: 40,
          background: ReGlowColors.BgInput,
          border: `1px solid ${ReGlowColors.Border}`,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 13, color: ReGlowColors.TextSecondary }}>Pilih preset</div>
        <div style={{ marginLeft: "auto", color: ReGlowColors.Accent, fontSize: 12, fontWeight: 700 }}>
          ▼
        </div>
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
          opacity: cardOpacity,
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
              background: i === 0 ? ReGlowColors.Accent : ReGlowColors.BgInput,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: i === 0 ? "#000" : ReGlowColors.TextPrimary,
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
