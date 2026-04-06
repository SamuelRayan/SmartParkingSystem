"use client"

import { useState, useCallback, useEffect } from "react"
import axios from "axios"
import { ParkingHeader } from "@/components/parking/parking-header"
import { LevelTabs } from "@/components/parking/level-tabs"
import { ParkingGrid } from "@/components/parking/parking-grid"
import { TimeSlotPicker } from "@/components/parking/time-slot-picker"
import { BookingButton } from "@/components/parking/booking-button"
import { DirectionsPanel } from "@/components/parking/directions-panel"
import { UsageAnalyticsPanel } from "@/components/parking/usage-analytics-panel"
import type { ParkingSlotData } from "@/components/parking/parking-slot"

const LEVELS = [1, 2, 3]

export default function ParkingDashboard() {
  const [activeLevel, setActiveLevel] = useState(1)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const [slotsByLevel, setSlotsByLevel] = useState<Record<number, ParkingSlotData[]>>({
    1: [],
    2: [],
    3: [],
  })

  // 🔥 FETCH FROM BACKEND DATABASE
  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8080/status")
      const backendData = res.data

      // Initialize empty levels
      const mapped: Record<number, ParkingSlotData[]> = {
        1: [],
        2: [],
        3: [],
      }

      // For now we assign slot 1–3 to level 1
      backendData.forEach((slot: any) => {
        const level = 1

        mapped[level].push({
          id: `P${level}-0${slot.slot_number}`,
          label: `P${level} - 0${slot.slot_number}`,
          status: slot.occupied ? "occupied" : "available",
        })
      })

      setSlotsByLevel(mapped)
    } catch (err) {
      console.error("Error fetching from backend:", err)
    }
  }

  // Auto refresh every 2 seconds
  useEffect(() => {
    fetchSlots()
    const interval = setInterval(fetchSlots, 2000)
    return () => clearInterval(interval)
  }, [])

  const currentSlots = slotsByLevel[activeLevel] || []

  const handleLevelChange = useCallback((level: number) => {
    setActiveLevel(level)
    setSelectedSlot(null)
  }, [])

  const handleSelectSlot = useCallback((id: string) => {
    setSelectedSlot((prev) => (prev === id ? null : id))
  }, [])

  const handleSelectTime = useCallback((time: string) => {
    setSelectedTime((prev) => (prev === time ? null : time))
  }, [])

  const handleBook = useCallback(async () => {
  if (!selectedSlot || !selectedTime) return

  try {
    const slotNumber = parseInt(selectedSlot.split("-")[1])

    await axios.post("http://127.0.0.1:8080/book", null, {
      params: {
        slot_number: slotNumber,
        level: activeLevel,
        booking_time: selectedTime,
      },
    })

    alert("Booking saved to backend ✅")

    setSelectedSlot(null)
    setSelectedTime(null)
  } catch (err) {
    console.error("Booking error:", err)
  }
}, [selectedSlot, selectedTime, activeLevel])

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6 md:py-10">
        <ParkingHeader name="Central Parking Tower" activeLevel={activeLevel} />

        <LevelTabs
          levels={LEVELS}
          activeLevel={activeLevel}
          onLevelChange={handleLevelChange}
        />

        <ParkingGrid
          slots={currentSlots}
          selectedSlot={selectedSlot}
          onSelectSlot={handleSelectSlot}
        />

        <TimeSlotPicker
          selectedTime={selectedTime}
          onSelectTime={handleSelectTime}
        />

        <DirectionsPanel
          selectedSlot={selectedSlot}
          activeLevel={activeLevel}
        />

        <BookingButton
          disabled={!selectedSlot || !selectedTime}
          selectedSlot={selectedSlot}
          selectedTime={selectedTime}
          onBook={handleBook}
        />

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-[#1e1e1e]" />
          <span className="text-[10px] font-semibold tracking-widest text-[#3a3a3a]">
            ANALYTICS
          </span>
          <div className="h-px flex-1 bg-[#1e1e1e]" />
        </div>

        <UsageAnalyticsPanel activeLevel={activeLevel} />
      </div>
    </main>
  )
}