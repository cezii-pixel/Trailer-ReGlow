import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { NoNIcon, NoNWordmark } from "../components/NoNLogo";
import { ReGlowColors } from "../utils/colors";

export const Outro = () => {
  const frame = useCurrentFrame();
  // 59–80s (frame 1770–2400): icon scales 1770–1890f, wordmark 1830–1930f, tagline 1880–1980f
  const iconScale = interpolate(frame, [1770, 1890], [0.5, 1]);
  const iconOpacity = interpolate(frame, [1770, 1890], [0, 1]);
  const wordmarkOpacity = interpolate(frame, [1830, 1930], [0, 1]);
  const taglineOpacity = interpolate(frame, [1880, 1980], [0, 0.85]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.Black }}>
      <div style={{ opacity: iconOpacity, transform: `scale(${iconScale})` }}>
        <NoNIcon width={220} height={220} strokeWidth={12} opacity={1} />
      </div>
      <div style={{ opacity: wordmarkOpacity }}>
        <NoNWordmark />
      </div>
      <Abs
        style={{
          top: "auto",
          bottom: 60,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            opacity: taglineOpacity,
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: 17,
            fontWeight: 600,
            color: ReGlowColors.OnDarkDim,
            letterSpacing: 2,
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          NoN — parent brand · ReGlow motion editor · on-device · no watermark
        </div>
      </Abs>
    </Abs>
  );
};
