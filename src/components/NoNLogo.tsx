import { AbsoluteFill as Abs, interpolate } from "remotion";
import { ReGlowColors } from "../utils/colors";

// NoN parent brand icon — white on black, taken from attached logo asset:
// thick "N" strokes with an oval loop in the centre (like "NoN" inside one glyph).
export const NoNIcon = ({
  width = 200,
  height = 200,
  strokeWidth = 10,
  opacity = 1,
}: {
  width?: number;
  height?: number;
  strokeWidth?: number;
  opacity?: number;
}) => {
  const cx = width / 2;
  const cy = height / 2;
  const ovalRx = width * 0.28;
  const ovalRy = height * 0.26;
  const armLength = height * 0.42;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="nonglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <line
        x1={cx - armLength * 0.95}
        y1={cy - height * 0.42}
        x2={cx - armLength * 0.95}
        y2={cy + height * 0.42}
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={opacity}
      />
      <line
        x1={cx - armLength * 0.95}
        y1={cy + height * 0.42}
        x2={cx + armLength * 0.95}
        y2={cy - height * 0.42}
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={opacity}
      />
      <line
        x1={cx + armLength * 0.95}
        y1={cy - height * 0.42}
        x2={cx + armLength * 0.95}
        y2={cy + height * 0.42}
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={opacity}
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={ovalRx}
        ry={ovalRy}
        fill="none"
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth}
        opacity={opacity}
      />
      <line
        x1={cx - ovalRx * 0.35}
        y1={cy - ovalRy * 0.75}
        x2={cx - ovalRx * 0.35}
        y2={cy + ovalRy * 0.75}
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth * 0.55}
        strokeLinecap="round"
        opacity={opacity}
      />
      <line
        x1={cx + ovalRx * 0.35}
        y1={cy - ovalRy * 0.75}
        x2={cx + ovalRx * 0.35}
        y2={cy + ovalRy * 0.75}
        stroke={ReGlowColors.White}
        strokeWidth={strokeWidth * 0.55}
        strokeLinecap="round"
        opacity={opacity}
      />
    </svg>
  );
};

export const NoNWordmark = ({
  durationInFrames = 120,
}: {
  durationInFrames?: number;
}) => {
  const opacity = interpolate(0, [0, durationInFrames], [0, 1]);

  return (
    <Abs
      style={{
        top: "auto",
        bottom: 110,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ opacity }}>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: -0.5,
            color: ReGlowColors.TextPrimary,
          }}
        >
          NoN
        </span>
      </div>
    </Abs>
  );
};
