import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const Audio = () => {
  const frame = useCurrentFrame();
  // 41–50s (frame 1230–1500): cards fade in 1230–1320f
  const cardOpacity = interpolate(frame, [1230, 1320], [0, 1]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.Navy }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          background: ReGlowColors.Navy,
          borderBottom: `1px solid ${ReGlowColors.NavyLine}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: ReGlowColors.OnNavy, letterSpacing: -0.5 }}>
          Audio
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
        <div style={{ fontSize: 26, fontWeight: 800, color: ReGlowColors.OnNavy, textAlign: "center" }}>
          Multi-track audio
        </div>
        <div style={{ fontSize: 15, color: ReGlowColors.OnDarkDim, textAlign: "center", maxWidth: 500 }}>
          Voice recording · audio effects · captions · multiple audio layers · keep pitch · <br />
          resampling & live mix — all on-device.
        </div>

        <div style={{ display: "flex", gap: 14, width: 640, marginTop: 24 }}>
          {[
            { label: "Voice", color: ReGlowColors.AudioBar },
            { label: "Music", color: ReGlowColors.AudioWave },
            { label: "FX", color: ReGlowColors.Accent },
          ].map((track) => (
            <div
              key={track.label}
              style={{
                flex: 1,
                height: 120,
                background: ReGlowColors.Panel,
                border: `1px solid ${ReGlowColors.NavyLine}`,
                borderRadius: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: `0 4px 12px ${ReGlowColors.BlackAlpha80}`,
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
              <div style={{ fontSize: 14, fontWeight: 700, color: ReGlowColors.OnNavy }}>{track.label}</div>
              <div style={{ fontSize: 11, color: ReGlowColors.OnDarkDim }}>Multi-track</div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: cardOpacity,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: ReGlowColors.OnDarkDim }}>
          Record voice · add effects · auto captions · export with audio
        </div>
      </div>
    </Abs>
  );
};
