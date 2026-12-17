import { interpolate, AbsoluteFill as Abs } from "remotion";
import { ReGlowColors } from "../utils/colors";

// 41-50s — ReGlow audio: multi-track, voice, FX, captions
export const Audio = ({ frame }: { frame: number }) => {
  const cardOpacity = interpolate(frame, [1230, 1320], [0, 1]);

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
          Audio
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

      {/* Audio cards */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: ReGlowColors.TextPrimary }}>
          Multi-track audio
        </div>
        <div style={{ fontSize: 13, color: ReGlowColors.TextSecondary, textAlign: "center", maxWidth: 500 }}>
          Voice recording · audio effects · captions · multiple audio layers · keep pitch · <br />
          resampling & live mix — all on-device.
        </div>

        <div style={{ display: "flex", gap: 14, width: 640, marginTop: 24 }}>
          {[
            { label: "Voice", color: ReGlowColors.Accent },
            { label: "Music", color: ReGlowColors.TextSecondary },
            { label: "FX", color: ReGlowColors.TextSecondary },
          ].map((track) => (
            <div
              key={track.label}
              style={{
                flex: 1,
                height: 120,
                background: ReGlowColors.BgPanel,
                border: `1px solid ${ReGlowColors.Border}`,
                borderRadius: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  background: track.color,
                  borderRadius: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 900, color: "#000" }}>{track.label[0]}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: ReGlowColors.TextPrimary }}>{track.label}</div>
              <div style={{ fontSize: 11, color: ReGlowColors.TextMuted }}>Multi-track</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div
        style={{
          position: "absolute",
          top: 72,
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
        ].map((item) => (
          <div
            key={item.label}
            style={{
              height: 36,
              background: ReGlowColors.BgInput,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ReGlowColors.TextPrimary,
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
