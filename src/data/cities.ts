export interface City {
  id: string; name: string; state: string; lat: number; lng: number
  /** Long-term average monthly rainfall (mm), Jan–Dec */
  monthlyMm: number[]
  /** Design peak hourly intensity (mm/hr) */
  peakMmHr: number
}

export const CITIES: City[] = [
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946, monthlyMm: [3, 5, 9, 45, 115, 80, 110, 140, 165, 160, 65, 23], peakMmHr: 90 },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707, monthlyMm: [24, 7, 15, 25, 52, 53, 83, 124, 119, 267, 309, 139], peakMmHr: 110 },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', lat: 19.076, lng: 72.8777, monthlyMm: [1, 1, 0, 3, 11, 505, 868, 555, 345, 64, 13, 2], peakMmHr: 140 },
  { id: 'delhi', name: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.209, monthlyMm: [20, 18, 15, 8, 15, 65, 210, 247, 125, 15, 6, 9], peakMmHr: 100 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', lat: 17.385, lng: 78.4867, monthlyMm: [4, 7, 16, 24, 31, 100, 165, 150, 150, 90, 20, 3], peakMmHr: 100 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, monthlyMm: [1, 1, 5, 15, 40, 115, 185, 115, 110, 70, 30, 5], peakMmHr: 100 },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639, monthlyMm: [13, 20, 33, 50, 120, 260, 330, 330, 290, 135, 25, 5], peakMmHr: 110 },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673, monthlyMm: [10, 20, 40, 125, 330, 650, 590, 380, 280, 320, 190, 40], peakMmHr: 120 },
]
