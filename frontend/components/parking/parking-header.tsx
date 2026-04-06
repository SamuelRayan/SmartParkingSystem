"use client"

import { MapPin, Wifi } from "lucide-react"

interface ParkingHeaderProps {
  name: string
  activeLevel: number
}

export function ParkingHeader({ name, activeLevel }: ParkingHeaderProps) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c8ff00]">
            <MapPin className="h-5 w-5 text-[#0a0a0a]" />
          </div>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#f5f5f5] md:text-2xl">
            {name}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Wifi className="h-4 w-4 text-[#c8ff00]" />
        <div className="flex flex-col items-end">
          <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-black leading-none text-[#c8ff00] md:text-3xl">
            L{activeLevel}
          </span>
          <span className="text-[10px] font-medium text-[#737373]">
            Parking Level {activeLevel}
          </span>
        </div>
      </div>
    </div>
  )
}
