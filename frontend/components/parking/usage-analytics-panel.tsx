"use client"

import { useEffect, useState } from "react"
import { BarChart3, Clock, TrendingUp, Flame } from "lucide-react"
import { cn } from "@/lib/utils"
import axios from "axios"

interface UsageAnalyticsPanelProps {
  activeLevel: number
}

function getUsageColor(percent: number) {
  if (percent >= 80) return "#ef4444"
  if (percent >= 50) return "#c8ff00"
  return "#22c55e"
}

function getUsageLabel(percent: number) {
  if (percent >= 80) return "High"
  if (percent >= 50) return "Medium"
  return "Low"
}

export function UsageAnalyticsPanel({ activeLevel }: UsageAnalyticsPanelProps) {
  const [analytics, setAnalytics] = useState<any>(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/analytics")
        setAnalytics(res.data)
      } catch (err) {
        console.error("Analytics fetch error:", err)
      }
    }

    fetchAnalytics()
    const interval = setInterval(fetchAnalytics, 5000)

    return () => clearInterval(interval)
  }, [])

  const levelData =
    analytics?.slots?.filter((slot: any) => slot.level === activeLevel) || []

  const mostUsed =
    levelData.length > 0
      ? [...levelData].sort((a: any, b: any) => b.usage_percent - a.usage_percent)[0]
      : null

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-[#c8ff00]" />
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#f5f5f5] md:text-xl">
          Usage Analytics
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {mostUsed && (
          <div className="flex items-center gap-3 rounded-2xl border border-[#c8ff00]/20 bg-[#c8ff00]/5 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8ff00]/20">
              <Flame className="h-5 w-5 text-[#c8ff00]" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="text-xs text-[#737373]">
                Most used spot on Level {activeLevel}
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#c8ff00]">
                {`P${mostUsed.level} - 0${mostUsed.slot_number}`}
              </span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-black text-[#c8ff00]">
                {mostUsed.usage_percent}%
              </span>
              <span className="text-[10px] text-[#525252]">occupancy rate</span>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-[#1e1e1e] bg-[#0f0f0f] p-4 md:p-5">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#525252]" />
            <span className="text-xs font-semibold text-[#737373]">
              Slot Occupancy - Level {activeLevel}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {levelData.map((slot: any) => {
              const barColor = getUsageColor(slot.usage_percent)
              const label = getUsageLabel(slot.usage_percent)

              return (
                <div key={slot.slot_number} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#d4d4d4]">
                      {`P${slot.level} - 0${slot.slot_number}`}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-xs text-[#525252]">
                        <Clock className="h-3 w-3" />
                        {Math.round(slot.average_duration_seconds / 60)}m
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          color: barColor,
                          backgroundColor: `${barColor}15`,
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  </div>

                  <div className="relative h-2.5 overflow-hidden rounded-full bg-[#1e1e1e]">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${slot.usage_percent}%`,
                        backgroundColor: barColor,
                        boxShadow: `0 0 10px ${barColor}40`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-[#3a3a3a]">
                    <span>{slot.total_sessions} total sessions</span>
                    <span>{slot.usage_percent}% occupied</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#1e1e1e] bg-[#0f0f0f] p-4 md:p-5">
          <div className="mb-3 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#525252]" />
            <span className="text-xs font-semibold text-[#737373]">
              Peak Hours Today
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {analytics?.peak_hours?.map(({ hour, intensity }: any) => (
              <div key={hour} className="flex flex-col items-center gap-1">
                <div
                  className="h-8 w-12 rounded-lg transition-all duration-300 md:w-14"
                  style={{
                    backgroundColor:
                      intensity >= 80
                        ? `rgba(239, 68, 68, ${intensity / 100})`
                        : intensity >= 50
                        ? `rgba(200, 255, 0, ${(intensity / 100) * 0.6})`
                        : `rgba(34, 197, 94, ${(intensity / 100) * 0.5})`,
                  }}
                />
                <span className="text-[9px] text-[#525252]">{hour}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] text-[#3a3a3a]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-4 rounded-sm bg-[#22c55e]/40" />
              Low
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-4 rounded-sm bg-[#c8ff00]/50" />
              Medium
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-4 rounded-sm bg-[#ef4444]/80" />
              High
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}