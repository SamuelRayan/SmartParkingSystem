"use client"

import { cn } from "@/lib/utils"
import { Car } from "lucide-react"

export type SlotStatus = "available" | "occupied" | "no-parking"

export interface ParkingSlotData {
  id: string
  label: string
  status: SlotStatus
}

interface ParkingSlotProps {
  slot: ParkingSlotData
  isSelected: boolean
  onSelect: (id: string) => void
}

function HazardStripes({ slotId }: { slotId: string }) {
  const patternId = `hazard-${slotId}`
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-40"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={patternId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="10" height="20" fill="#c8ff00" />
          <rect x="10" width="10" height="20" fill="#1a1a1a" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

function CarIcon({ color }: { color: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center">
      <div
        className="flex h-16 w-10 flex-col items-center justify-center rounded-md border-2 md:h-20 md:w-12"
        style={{ borderColor: color, backgroundColor: `${color}22` }}
      >
        <Car className="h-8 w-8 md:h-10 md:w-10" style={{ color }} />
      </div>
      <div className="mt-1 flex gap-1">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  )
}

const carColors = ["#ef4444", "#3b82f6", "#f5f5f5"]

function getCarColor(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash)
  }
  return carColors[Math.abs(hash) % carColors.length]
}

export function ParkingSlot({ slot, isSelected, onSelect }: ParkingSlotProps) {
  const isAvailable = slot.status === "available"
  const isOccupied = slot.status === "occupied"
  const isNoParking = slot.status === "no-parking"
  const carColor = getCarColor(slot.id)

  return (
    <button
      onClick={() => isAvailable && onSelect(slot.id)}
      disabled={!isAvailable}
      className={cn(
        "relative flex h-36 w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 transition-all duration-300 md:h-44",
        isAvailable && !isSelected &&
          "cursor-pointer border-[#2a2a2a] bg-[#141414] hover:border-[#c8ff00]/50 hover:shadow-[0_0_15px_rgba(200,255,0,0.1)]",
        isAvailable && isSelected &&
          "cursor-pointer border-[#c8ff00] bg-[#c8ff00]/10 shadow-[0_0_25px_rgba(200,255,0,0.2)]",
        isOccupied &&
          "cursor-not-allowed border-[#2a2a2a] bg-[#0f0f0f]",
        isNoParking &&
          "cursor-not-allowed border-[#2a2a2a] bg-[#0f0f0f]"
      )}
    >
      {/* Hazard stripes for occupied and no-parking */}
      {(isOccupied || isNoParking) && <HazardStripes slotId={slot.id} />}

      {/* Slot label */}
      <span
        className={cn(
          "absolute left-2 top-2 z-10 text-xs font-bold md:text-sm",
          isAvailable && isSelected ? "text-[#c8ff00]" : "text-[#525252]"
        )}
      >
        {slot.label}
      </span>

      {/* Content */}
      {isOccupied && (
        <CarIcon color={carColor} />
      )}

      {isNoParking && (
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#ef4444]">
            <span className="text-xs font-bold text-[#ef4444]">X</span>
          </div>
          <span className="text-[10px] font-medium text-[#ef4444]">No Parking</span>
        </div>
      )}

      {isAvailable && !isSelected && (
        <div className="flex flex-col items-center gap-1">
          <div className="h-10 w-10 rounded-full border-2 border-dashed border-[#2a2a2a] md:h-12 md:w-12" />
          <span className="text-[10px] font-medium text-[#525252]">Available</span>
        </div>
      )}

      {isAvailable && isSelected && (
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#c8ff00] bg-[#c8ff00]/20 md:h-12 md:w-12">
            <svg className="h-5 w-5 text-[#c8ff00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-[10px] font-semibold text-[#c8ff00]">Selected</span>
        </div>
      )}

      {/* Status indicator dot */}
      <span
        className={cn(
          "absolute right-2 top-2 z-10 h-2.5 w-2.5 rounded-full",
          isAvailable && "bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.5)]",
          isOccupied && "bg-[#ef4444] shadow-[0_0_8px_rgba(239,68,68,0.5)]",
          isNoParking && "bg-[#737373]"
        )}
      />
    </button>
  )
}
