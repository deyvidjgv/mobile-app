/**
 * Comida Rápida App — color palette.
 * Warm, high-energy fast-food palette: chili red primary, mango yellow accent.
 */
export const colors = {
  primary: "#FF4B3E",
  primaryDark: "#E23327",
  primaryLight: "#FFE3E0",
  accent: "#FFC93C",
  accentDark: "#F2A900",

  background: "#FFF8F2",
  surface: "#FFFFFF",
  surfaceAlt: "#FFF1E6",

  textPrimary: "#241A17",
  textSecondary: "#7A6B66",
  textMuted: "#B3A6A2",
  textOnPrimary: "#FFFFFF",

  border: "#F0E4DE",
  divider: "#F5EAE4",

  success: "#2FAE60",
  warning: "#FFB020",
  danger: "#E5484D",

  overlay: "rgba(36, 26, 23, 0.55)",
  shadow: "#2A1B14",
} as const;

export type ColorToken = keyof typeof colors;
