// ReGlow design tokens — extracted from actual screen recording of ReGlow app
// Dark theme with green accent (#00FF88)

export const ReGlowColors = {
  // Backgrounds
  BgDark: "#121212",
  BgPanel: "#1a1a1a",
  BgCard: "#2a2a2a",
  BgInput: "#333333",

  // Accent (green from ReGlow FAB and primary buttons)
  Accent: "#00FF88",
  AccentDark: "#00CC6A",
  AccentGlow: "rgba(0, 255, 136, 0.3)",

  // Text
  TextPrimary: "#FFFFFF",
  TextSecondary: "#999999",
  TextMuted: "#666666",

  // Borders / lines
  Border: "#333333",
  BorderLight: "#444444",

  // Buttons
  ButtonPrimary: "#00FF88",
  ButtonPrimaryText: "#000000",
  ButtonSecondary: "#333333",
  ButtonSecondaryText: "#FFFFFF",

  // Timeline
  TimelineBar: "#00FF88",
  TimelineBg: "#2a2a2a",

  // Bottom nav
  BottomNavBg: "#1a1a1a",
  BottomNavActive: "#00FF88",
  BottomNavInactive: "#666666",

  // Scrim / overlay
  Scrim: "rgba(0, 0, 0, 0.5)",

  // White / black
  White: "#FFFFFF",
  Black: "#000000",
} as const;

export type ReGlowColor = (typeof ReGlowColors)[keyof typeof ReGlowColors];
