export function formatSize(size) {
  return String(size ?? "").replace(/^talla\s+/i, "").trim()
}
