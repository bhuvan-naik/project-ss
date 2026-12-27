export type LL = [number, number]
export const SQFT_PER_SQM = 10.7639

export function haversineKm(a: LL, b: LL): number {
  const R = 6371, rad = Math.PI / 180
  const dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function polygonAreaSqm(pts: LL[]): number {
  if (pts.length < 3) return 0
  const R = 6378137, rad = Math.PI / 180
  const lat0 = (pts.reduce((s, p) => s + p[0], 0) / pts.length) * rad
  const xy = pts.map(([la, ln]) => [ln * rad * R * Math.cos(lat0), la * rad * R])
  let a = 0
  for (let i = 0; i < xy.length; i++) {
    const [x1, y1] = xy[i], [x2, y2] = xy[(i + 1) % xy.length]
    a += x1 * y2 - x2 * y1
  }
  return Math.abs(a) / 2
}
