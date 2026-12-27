import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { LL } from '../utils/geo'

// Keyless, for light traffic only: https://operations.osmfoundation.org/policies/tiles/
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

interface PickerProps { center: LL; drawing: boolean; polygon: LL[]; onPick: (p: LL) => void; onVertex: (p: LL) => void }

export function MapPicker({ center, drawing, polygon, onPick, onVertex }: PickerProps) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const marker = useRef<L.CircleMarker | null>(null)
  const shape = useRef<L.Polygon | null>(null)
  const cb = useRef({ drawing, onPick, onVertex })
  cb.current = { drawing, onPick, onVertex }

  useEffect(() => {
    if (!el.current) return
    const m = L.map(el.current).setView(center, 13)
    L.tileLayer(TILES, { attribution: ATTR, maxZoom: 19 }).addTo(m)
    m.on('click', (e: L.LeafletMouseEvent) => {
      const p: LL = [e.latlng.lat, e.latlng.lng]
      if (cb.current.drawing) cb.current.onVertex(p)
      else cb.current.onPick(p)
    })
    marker.current = L.circleMarker(center, { radius: 9, color: '#0F766E', fillColor: '#06B6D4', fillOpacity: 0.9, weight: 3 }).addTo(m)
    map.current = m
    return () => { m.remove(); map.current = null; marker.current = null; shape.current = null }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    marker.current?.setLatLng(center)
    map.current?.setView(center, Math.max(map.current.getZoom(), 13))
  }, [center])

  useEffect(() => {
    const m = map.current
    if (!m) return
    shape.current?.remove()
    shape.current = polygon.length ? L.polygon(polygon, { color: '#06B6D4', fillColor: '#06B6D4', fillOpacity: 0.3, weight: 2 }).addTo(m) : null
  }, [polygon])

  return <div ref={el} className="h-72 w-full overflow-hidden rounded-2xl border border-slate-200" style={{ cursor: drawing ? 'crosshair' : undefined }} />
}

/** India, so the whole country fits on any screen width. */
const INDIA: L.LatLngBoundsExpression = [[8, 68.5], [33, 90]]

export interface Pin { id: string; lat: number; lng: number; title: string; lines: string[]; example: boolean }

/** Titles are typed by users, so popups are built as text and never as HTML strings. */
function popup(p: Pin): HTMLElement {
  const box = document.createElement('div')
  const title = document.createElement('strong')
  title.textContent = p.title
  box.append(title)
  p.lines.forEach((line) => { const row = document.createElement('div'); row.textContent = line; box.append(row) })
  return box
}

export function PinsMap({ pins }: { pins: Pin[] }) {
  const el = useRef<HTMLDivElement>(null)
  const layer = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!el.current) return
    const m = L.map(el.current, { scrollWheelZoom: false }).fitBounds(INDIA)
    L.tileLayer(TILES, { attribution: ATTR, maxZoom: 19 }).addTo(m)
    layer.current = L.layerGroup().addTo(m)
    return () => { m.remove(); layer.current = null }
  }, [])

  useEffect(() => {
    const g = layer.current
    if (!g) return
    g.clearLayers()
    pins.forEach((p) => L.circleMarker([p.lat, p.lng], { radius: 8, color: '#0F766E', fillColor: p.example ? '#FFFFFF' : '#0F766E', fillOpacity: 1, weight: 3 }).bindPopup(popup(p)).addTo(g))
  }, [pins])

  return <div ref={el} className="h-[28rem] w-full overflow-hidden rounded-2xl border border-slate-200" />
}
