// ============================================================================
// Design Tokens — UiPath ProcureMind AI
// ============================================================================

export const colors = {
  brand: {
    primary: "#FA4616",
    primaryHover: "#E03D12",
    primaryMuted: "#FA461610",
    secondary: "#1B365D",
    secondaryHover: "#152B4D",
    accent: "#00B4D8",
  },
  semantic: {
    success: "#10B981",
    successMuted: "#10B98115",
    warning: "#F59E0B",
    warningMuted: "#F59E0B15",
    danger: "#EF4444",
    dangerMuted: "#EF444415",
    info: "#3B82F6",
    infoMuted: "#3B82F615",
  },
  neutral: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
    950: "#020617",
  },
} as const;

export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
  "3xl": "4rem",
} as const;

export const typography = {
  display: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
  h1: "text-2xl md:text-3xl font-bold tracking-tight",
  h2: "text-xl md:text-2xl font-semibold",
  h3: "text-lg font-semibold",
  h4: "text-base font-semibold",
  body: "text-sm leading-relaxed",
  bodySmall: "text-xs leading-relaxed",
  caption: "text-[11px] leading-snug",
  mono: "font-mono text-xs",
} as const;
