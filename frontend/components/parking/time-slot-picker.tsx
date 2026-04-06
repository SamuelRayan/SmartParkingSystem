"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface TimeSlotPickerProps {
  selectedTime: string | null
  onSelectTime: (time: string) => void
}

const generateTimeSlots = () => {
  const slots: string[] = []
  for (let h = 6; h <= 22; h++) {
    slots.push(`${h.toString().padStart(2, "0")}:00`)
  }
  return slots
}

// Simulate some booked slots
const bookedSlots = new Set(["08:00", "13:00", "14:00"])

export function TimeSlotPicker({ selectedTime, onSelectTime }: TimeSlotPickerProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const allSlots = generateTimeSlots()

  const formatDate = (date: Date) => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)

    if (date.toDateString() === today.toDateString()) return "Today"
    if (date.toDateString() === tomorrow.toDateString()) return "Tomorrow"

    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const prevDay = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() - 1)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (newDate >= today) setCurrentDate(newDate)
  }

  const nextDay = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + 1)
    setCurrentDate(newDate)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#f5f5f5] md:text-xl">
          Pick available timeslot
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={prevDay}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e1e1e] text-[#737373] transition-colors hover:bg-[#2a2a2a] hover:text-[#f5f5f5]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[80px] text-center text-sm font-semibold text-[#f5f5f5]">
            {formatDate(currentDate)}
          </span>
          <button
            onClick={nextDay}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e1e1e] text-[#737373] transition-colors hover:bg-[#2a2a2a] hover:text-[#f5f5f5]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {allSlots.map((time) => {
          const isBooked = bookedSlots.has(time)
          const isSelected = selectedTime === time

          return (
            <button
              key={time}
              onClick={() => !isBooked && onSelectTime(time)}
              disabled={isBooked}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                isSelected
                  ? "bg-[#c8ff00] text-[#0a0a0a] shadow-[0_0_15px_rgba(200,255,0,0.3)]"
                  : isBooked
                    ? "cursor-not-allowed bg-[#1e1e1e] text-[#3a3a3a] line-through"
                    : "bg-[#1e1e1e] text-[#d4d4d4] hover:bg-[#2a2a2a] hover:text-[#f5f5f5]"
              )}
            >
              {time}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-[11px] text-[#525252]">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-5 rounded-full bg-[#1e1e1e]" />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-5 rounded-full bg-[#c8ff00]" />
          Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-5 rounded-full bg-[#1e1e1e] line-through" />
          Booked
        </span>
      </div>
    </div>
  )
}
