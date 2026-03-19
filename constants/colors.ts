const ACCENT = "#00E5FF";
const ACCENT_SECONDARY = "#7B61FF";
const ACCENT_GREEN = "#00D68F";
const ACCENT_ORANGE = "#FF6B35";

export const Colors = {
  background: "#080C14",
  surface: "#111827",
  surfaceElevated: "#1A2235",
  surfaceCard: "#151E2E",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.15)",

  text: "#FFFFFF",
  textSecondary: "rgba(255,255,255,0.6)",
  textMuted: "rgba(255,255,255,0.35)",

  accent: ACCENT,
  accentSecondary: ACCENT_SECONDARY,
  accentGreen: ACCENT_GREEN,
  accentOrange: ACCENT_ORANGE,

  gradientAccent: [ACCENT, ACCENT_SECONDARY] as [string, string],
  gradientCard: ["#1A2235", "#111827"] as [string, string],

  tabActive: ACCENT,
  tabInactive: "rgba(255,255,255,0.4)",

  danger: "#FF4D4F",
  success: ACCENT_GREEN,
  warning: ACCENT_ORANGE,

  skeleton: "#1A2235",
  skeletonHighlight: "#212C42",
};

export default Colors;
