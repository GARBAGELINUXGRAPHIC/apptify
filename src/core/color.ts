export function normalizeHex(hex: string, allowAlpha = false): string | null {
  let value = hex.trim().replace(/^#/, '')
  if (!/^[\da-f]+$/i.test(value) || !(allowAlpha ? [3, 4, 6, 8] : [3, 6]).includes(value.length)) return null
  if (value.length === 3 || value.length === 4) value = [...value].map(char => char + char).join('')
  return `#${value.toLowerCase()}`
}
