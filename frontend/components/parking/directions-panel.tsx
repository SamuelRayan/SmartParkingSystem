"use client"

import { Navigation, MapPin, ExternalLink } from "lucide-react"

interface DirectionsPanelProps {
  selectedSlot: string | null
  activeLevel: number
}

export function DirectionsPanel({ selectedSlot, activeLevel }: DirectionsPanelProps) {
  // Placeholder coordinates per slot — replace with real data when integrating Google Maps
  const slotCoordinates: Record<string, { lat: number; lng: number; floor: string }> = {
    "P1-01": { lat: 12.9716, lng: 77.5946, floor: "Level 1, Row A" },
    "P1-02": { lat: 12.9716, lng: 77.5946, floor: "Level 1, Row A" },
    "P1-03": { lat: 12.9716, lng: 77.5946, floor: "Level 1, Row A" },
    "P2-01": { lat: 12.9716, lng: 77.5946, floor: "Level 2, Row A" },
    "P2-02": { lat: 12.9716, lng: 77.5946, floor: "Level 2, Row A" },
    "P2-03": { lat: 12.9716, lng: 77.5946, floor: "Level 2, Row A" },
    "P3-01": { lat: 12.9716, lng: 77.5946, floor: "Level 3, Row A" },
    "P3-02": { lat: 12.9716, lng: 77.5946, floor: "Level 3, Row A" },
    "P3-03": { lat: 12.9716, lng: 77.5946, floor: "Level 3, Row A" },
  }

  const slotInfo = selectedSlot ? slotCoordinates[selectedSlot] : null

  // Build a Google Maps directions URL — replace destination with real coordinates
  const getMapsUrl = () => {
    if (!slotInfo) return "#"
    return `https://www.google.com/maps/dir/?api=1&destination=${slotInfo.lat},${slotInfo.lng}`
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Navigation className="h-5 w-5 text-[#c8ff00]" />
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#f5f5f5] md:text-xl">
          Directions
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1e1e1e] bg-[#0f0f0f]">
        {selectedSlot ? (
          <>
            {/* Map placeholder — replace this div with a Google Maps embed or @react-google-maps/api */}
            <div
              id="directions-map-container"
              className="relative flex h-48 items-center justify-center bg-[#111111] md:h-56"
            >
              {/* Grid lines to simulate a map background */}
              <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c8ff00" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                </svg>
              </div>

              {/* Pulsing pin marker */}
              <div className="relative flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="absolute -inset-3 animate-ping rounded-full bg-[#c8ff00]/20" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#c8ff00] bg-[#c8ff00]/20">
                    <MapPin className="h-6 w-6 text-[#c8ff00]" />
                  </div>
                </div>
                <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#c8ff00]">
                  {selectedSlot}
                </span>
              </div>

              {/* Google Maps integration hint */}
              <span className="absolute bottom-2 right-2 text-[10px] text-[#3a3a3a]">
                Google Maps integration ready
              </span>
            </div>

            {/* Slot details and navigate button */}
            <div className="flex items-center justify-between border-t border-[#1e1e1e] p-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#f5f5f5]">
                  Spot {selectedSlot}
                </span>
                <span className="text-xs text-[#525252]">
                  {slotInfo?.floor || `Level ${activeLevel}`}
                </span>
              </div>
              <a
                href={getMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#c8ff00] px-4 py-2.5 text-sm font-bold text-[#0a0a0a] transition-all duration-200 hover:bg-[#d4ff33] hover:shadow-[0_0_20px_rgba(200,255,0,0.3)] active:scale-[0.97]"
              >
                <Navigation className="h-4 w-4" />
                Navigate
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </>
        ) : (
          <div className="flex h-48 flex-col items-center justify-center gap-3 md:h-56">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#2a2a2a]">
              <MapPin className="h-6 w-6 text-[#3a3a3a]" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm font-medium text-[#525252]">No spot selected</span>
              <span className="text-xs text-[#3a3a3a]">Select a parking spot to get directions</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
