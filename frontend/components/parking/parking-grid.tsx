"use client"

import { ParkingSlot, type ParkingSlotData } from "./parking-slot"

interface ParkingGridProps {
  slots: ParkingSlotData[]
  selectedSlot: string | null
  onSelectSlot: (id: string) => void
}

export function ParkingGrid({ slots, selectedSlot, onSelectSlot }: ParkingGridProps) {
  const availableCount = slots.filter((s) => s.status === "available").length
  const occupiedCount = slots.filter((s) => s.status === "occupied").length

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#f5f5f5] md:text-xl">
          Choose a parking spot
        </h2>
        <div className="flex items-center gap-4 text-xs text-[#737373]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            {availableCount} Free
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
            {occupiedCount} Occupied
          </span>
        </div>
      </div>

      {/* Parking road layout */}
      <div className="relative rounded-2xl border border-[#1e1e1e] bg-[#0f0f0f] p-4 md:p-6">
        {/* Road markings */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#1e1e1e]" />

        {/* Top row of slots */}
        <div className="relative mb-8 grid gap-3" style={{ gridTemplateColumns: `repeat(${slots.length}, 1fr)` }}>
          {slots.map((slot) => (
            <ParkingSlot
              key={slot.id}
              slot={slot}
              isSelected={selectedSlot === slot.id}
              onSelect={onSelectSlot}
            />
          ))}
        </div>

        {/* Driving lane indicator */}
        <div className="flex items-center justify-center gap-2 py-2">
          <div className="h-px flex-1 bg-[#1e1e1e]" />
          <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-widest text-[#525252]">
            DRIVING LANE
          </span>
          <svg className="h-3 w-3 text-[#525252]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          <div className="h-px flex-1 bg-[#1e1e1e]" />
        </div>
      </div>
    </div>
  )
}
