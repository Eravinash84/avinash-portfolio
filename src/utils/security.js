/**
 * Allow only safe HTTPS external URLs (blocks javascript:, data:, or unencrypted schemes).
 */
export function safeExternalUrl(url) {
  if (typeof url !== 'string') return '#'
  const trimmed = url.trim()
  if (trimmed.startsWith('https://')) return trimmed
  return '#'
}

/**
 * Strip CR/LF/control characters and bound length for mailto fields.
 */
export function sanitizeMailField(value, maxLen = 200) {
  if (typeof value !== 'string') return ''
  return value.replace(/[\r\n\0]/g, ' ').trim().slice(0, maxLen)
}
