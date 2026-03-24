export interface ThemeColors {
  background: string
  surface: string
  primary: string
  secondary: string
  accent: string
  text: string
  textMuted: string
  border: string
}

export interface ThemeFonts {
  heading: string
  body: string
  mono: string
}

export interface Theme {
  id: string
  name: string
  description: string
  colors: ThemeColors
  fonts: ThemeFonts
  borderRadius: string
  shadow: string
  /** CSS variables mapped to this theme — injected on :root */
  cssVars: Record<string, string>
}
