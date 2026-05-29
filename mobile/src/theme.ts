export const colors = {
  bg: '#1a1a1a',
  surface: '#242424',
  surface2: '#2d2d2d',
  text: 'rgba(255, 255, 255, 0.87)',
  textMuted: 'rgba(255, 255, 255, 0.6)',
  primary: '#646cff',
  primaryHover: '#535bf2',
  danger: '#e53e3e',
  success: '#48bb78',
  border: 'rgba(255, 255, 255, 0.1)',
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
}

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  pill: 999,
}

export const text = {
  h1: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 22, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, color: colors.text, lineHeight: 24 },
  muted: { fontSize: 14, color: colors.textMuted },
  code: { fontFamily: 'Menlo', fontSize: 14, color: colors.text },
}
