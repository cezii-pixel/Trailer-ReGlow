// ReGlow design tokens — extracted from shared/kotlin/app/absentmotion/ui/theme/Am.kt
// All colors reproduced faithfully from ReGlow source so the trailer matches the app exactly.

export const ReGlowColors = {
  // Core brand
  Accent: "#B794FF",        // Violet accent
  AccentLit: "#D9C4FF",
  AccentGlow: "#E8D5FF",
  AccentDeep: "#9A73E0",
  OnAccent: "#FFFFFF",

  // Navy / dark surfaces
  Navy: "#2B2825",
  HomeBg: "#F3F1EE",
  HomeAccent: "#7C3AED",
  OnNavy: "#F2F3F5",
  OnNavyAccent: "#FFFFFF",
  NavyHi: "#4A4740",
  NavyLine: "#3B3832",
  HomeInk: "#2B2825",
  HomeMid: "#6B675F",
  HomeDim: "#9A9790",
  HomeFaint: "#C9C7C1",
  HomeLine: "#E5E3DD",

  // Editor dark surfaces
  PreviewBg: "#14161A",
  TimelineBg: "#1C1E24",
  Panel: "#25272D",
  PanelInset: "#33363D",
  Button: "#3B3D43",
  Field: "#33363D",
  FieldHi: "#4A4D54",
  Chosen: "#3F4249",
  Well: "#1C1E24",
  Deepest: "#121418",
  Line: "#3B3D43",
  MenuLine: "#4A4D54",
  Scrim: "#000000",
  PressEditor: "#33363D",

  // Text
  OnDark: "#F2F3F5",
  OnDarkDim: "#B8BCC2",
  Caption: "#B8BCC2",
  Faint: "#7A7E86",
  Inactive: "#6B6F77",

  // Accent variants
  Cool: "#6DB8FF",
  CoolDeep: "#3A8EDB",
  Gold: "#FFD65C",
  Favorite: "#FF4D6D",
  Warning: "#FFB34D",
  Bookmark: "#FFD65C",

  // Layer bars
  LayerBar: "#3B3D43",
  LayerBarStripe: "#4A4D54",
  TextBar: "#4A90E2",
  TextBarStripe: "#6BA3F0",
  AudioBar: "#A855F7",
  AudioWave: "#C49BFF",
  OnBar: "#FFFFFF",
  OnAudioBar: "#FFFFFF",

  // Home surfaces
  Card: "#FFFFFF",
  SheetBg: "#FFFFFF",

  // Black / white
  Black: "#000000",
  White: "#FFFFFF",
  WhiteAlpha16: "rgba(255, 255, 255, 0.16)",
  WhiteAlpha18: "rgba(255, 255, 255, 0.18)",
  BlackAlpha70: "rgba(0, 0, 0, 0.70)",
  BlackAlpha80: "rgba(0, 0, 0, 0.80)",
} as const;

export type ReGlowColor = (typeof ReGlowColors)[keyof typeof ReGlowColors];
