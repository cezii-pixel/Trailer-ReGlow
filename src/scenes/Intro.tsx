import { AbsoluteFill as Abs, interpolate, useCurrentFrame } from "remotion";
import { ReGlowLogo, ReGlowWordmark } from "../components/ReGlowLogo";
import { ReGlowColors } from "../utils/colors";

export const Intro = () => {
  const frame = useCurrentFrame();
  // 0–5s: fade in mark (0–90f), wordmark (45–135f), tagline (90–180f)
  const markOpacity = interpolate(frame, [0, 90], [0, 1]);
  const wordmarkOpacity = interpolate(frame, [45, 135], [0, 1]);
  const taglineOpacity = interpolate(frame, [90, 180], [0, 0.9]);

  return (
    <Abs style={{ top: 0, left: 0, right: 0, bottom: 0, background: ReGlowColors.Black }}>
      <div style={{ opacity: markOpacity }}>
        <ReGlowLogo scale={1} />
      </div>
      <div style={{ opacity: wordmarkOpacity }}>
        <ReGlowWordmark />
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
            fontSize: 18,
            fontWeight: 600,
            color: ReGlowColors.OnDarkDim,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Motion graphics · animation · video editor
        </div>
      </Abs>
    </Abs>
  );
};
