import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowColors } from "../utils/colors";

export const Effects = () => {
  const frame = useCurrentFrame();
  // 23–32s (frame 690–960): cards fade in 690–780f
  const cardOpacity = interpolate(frame, [690, 780], [0, 1]);

  const effectCards = [
    { name: "Glow", desc: "Bloom & neon glow", color: ReGlowColors.Accent },
    { name: "Shake", desc: "Camera shake presets", color: ReGlowColors.Favorite },
    { name: "Warp", desc: "Mesh & lens distortion", color: ReGlowColors.Cool },
    { name: "Blur", desc: "Gaussian & motion blur", color: ReGlowColors.OnDarkDim },
    { name: "Color", desc: "Hue, saturation, curves", color: ReGlowColors.Gold },
    { name: "3D", desc: "3D models, lights, nulls", color: ReGlowColors.HomeAccent },
    { name: "AI Cut-out", desc: "Background removal", color: ReGlowColors.Warning },
    { name: "Captions", desc: "Auto captioning", color: ReGlowColors.TextBar },
  ];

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
          Effects
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 80,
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
          251 effects — Alight Motion names & presets
        </div>
        <div style={{ fontSize: 15, color: ReGlowColors.OnDarkDim, textAlign: "center", maxWidth: 500 }}>
          Glow, shake, warp, blur, color, distortion, 3D — plus AI cut-out, background removal<br />
          and captioning. Every effect runs on-device, offline.
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
            width: 640,
            marginTop: 24,
          }}
        >
          {effectCards.map((e) => (
            <div
              key={e.name}
              style={{
                width: 300,
                height: 88,
                background: ReGlowColors.Panel,
                border: `1px solid ${ReGlowColors.NavyLine}`,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                padding: "0 16",
                gap: 14,
                boxShadow: `0 4px 12px ${ReGlowColors.BlackAlpha80}`,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: e.color,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 16, fontWeight: 900, color: "#000" }}>{e.name[0]}</span>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: ReGlowColors.OnNavy }}>{e.name}</div>
                <div style={{ fontSize: 11, color: ReGlowColors.OnDarkDim }}>{e.desc}</div>
              </div>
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
          All effects run on your phone — no cloud, no uploads
        </div>
      </div>
    </Abs>
  );
};
