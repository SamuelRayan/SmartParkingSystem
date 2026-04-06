"use client"

import { cn } from "@/lib/utils"

interface BookingButtonProps {
  disabled: boolean
  selectedSlot: string | null
  selectedTime: string | null
  onBook: () => void
}

export function BookingButton({ disabled, selectedSlot, selectedTime, onBook }: BookingButtonProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#1e1e1e] bg-[#0f0f0f] p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[#525252]">Selected spot</span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#f5f5f5]">
            {selectedSlot || "None"}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[#525252]">Time</span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#f5f5f5]">
            {selectedTime || "None"}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[#525252]">Duration</span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#f5f5f5]">
            1 Hour
          </span>
        </div>
      </div>

      <button
        onClick={onBook}
        disabled={disabled}
        className={cn(
          "w-full rounded-xl py-3.5 text-sm font-bold transition-all duration-300",
          disabled
            ? "cursor-not-allowed bg-[#1e1e1e] text-[#525252]"
            : "bg-[#c8ff00] text-[#0a0a0a] shadow-[0_0_30px_rgba(200,255,0,0.25)] hover:bg-[#d4ff33] hover:shadow-[0_0_40px_rgba(200,255,0,0.35)] active:scale-[0.98]"
        )}
      >
        {disabled ? "Select a spot & time" : "Book Parking"}
      </button>
    </div>
  )
}
