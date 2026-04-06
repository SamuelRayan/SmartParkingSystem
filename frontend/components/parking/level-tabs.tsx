"use client"

import { cn } from "@/lib/utils"

interface LevelTabsProps {
  levels: number[]
  activeLevel: number
  onLevelChange: (level: number) => void
}

export function LevelTabs({ levels, activeLevel, onLevelChange }: LevelTabsProps) {
  return (
    <div className="flex items-center gap-2">
      {levels.map((level) => (
        <button
          key={level}
          onClick={() => onLevelChange(level)}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200",
            activeLevel === level
              ? "bg-[#c8ff00] text-[#0a0a0a] shadow-[0_0_20px_rgba(200,255,0,0.3)]"
              : "bg-[#1e1e1e] text-[#737373] hover:bg-[#2a2a2a] hover:text-[#a3a3a3]"
          )}
        >
          Level {level}
        </button>
      ))}
    </div>
  )
}
