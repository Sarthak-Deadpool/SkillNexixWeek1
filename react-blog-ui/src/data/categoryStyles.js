// Each category gets a syntax-highlighting-inspired accent color,
// echoing the "code editor" visual language of the rest of the UI.
export const CATEGORY_STYLES = {
  Technology: { color: '#2563EB', tint: '#EFF4FF' },
  Design: { color: '#DB2777', tint: '#FDF1F7' },
  React: { color: '#0891B2', tint: '#ECFAFC' },
  JavaScript: { color: '#D97706', tint: '#FEF6E9' },
  Productivity: { color: '#16A34A', tint: '#F0FBF3' },
}

export const DEFAULT_STYLE = { color: '#6B7280', tint: '#F3F4F6' }

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || DEFAULT_STYLE
}
