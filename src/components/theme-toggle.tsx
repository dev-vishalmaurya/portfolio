"use client"

import * as React from "react"
import { Moon, Sun, Monitor, Check, Palette, X } from "lucide-react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"

// ── 28 themes ──────────────────────────────────────────────
const themes = [
  // Row 1 – Blues
  { name: "Blue",      value: "blue",      color: "#3b82f6", group: "Cool" },
  { name: "Ocean",     value: "ocean",     color: "#0ea5e9", group: "Cool" },
  { name: "Cyan",      value: "cyan",      color: "#06b6d4", group: "Cool" },
  { name: "Midnight",  value: "midnight",  color: "#3b4fd8", group: "Cool" },
  // Row 2 – Greens
  { name: "Emerald",   value: "emerald",   color: "#10b981", group: "Nature" },
  { name: "Forest",    value: "forest",    color: "#22c55e", group: "Nature" },
  { name: "Mint",      value: "mint",      color: "#34d399", group: "Nature" },
  { name: "Spring",    value: "spring",    color: "#86efac", group: "Nature" },
  // Row 3 – Reds & Warm
  { name: "Rose",      value: "rose",      color: "#f43f5e", group: "Warm" },
  { name: "Crimson",   value: "crimson",   color: "#dc2626", group: "Warm" },
  { name: "Lava",      value: "lava",      color: "#ef4444", group: "Warm" },
  { name: "Sunset",    value: "sunset",    color: "#f97316", group: "Warm" },
  // Row 4 – Yellows & Earth
  { name: "Amber",     value: "amber",     color: "#f59e0b", group: "Earth" },
  { name: "Gold",      value: "gold",      color: "#eab308", group: "Earth" },
  { name: "Coffee",    value: "coffee",    color: "#a16207", group: "Earth" },
  { name: "Slate",     value: "slate",     color: "#64748b", group: "Earth" },
  // Row 5 – Purples & Pinks
  { name: "Violet",    value: "violet",    color: "#8b5cf6", group: "Vibrant" },
  { name: "Galaxy",    value: "galaxy",    color: "#7c3aed", group: "Vibrant" },
  { name: "Cyber",     value: "cyber",     color: "#e879f9", group: "Vibrant" },
  { name: "Sakura",    value: "sakura",    color: "#f472b6", group: "Vibrant" },
  // Row 6 – Extra specials
  { name: "Neon",      value: "neon",      color: "#84cc16", group: "Special" },
  { name: "Aurora",    value: "aurora",    color: "#14b8a6", group: "Special" },
  { name: "Infrared",  value: "infrared",  color: "#fb7185", group: "Special" },
  { name: "Electric",  value: "electric",  color: "#38bdf8", group: "Special" },
  { name: "Peach",     value: "peach",     color: "#fb923c", group: "Special" },
  { name: "Lavender",  value: "lavender",  color: "#a78bfa", group: "Special" },
  { name: "Teal",      value: "teal",      color: "#2dd4bf", group: "Special" },
  { name: "Indigo",    value: "indigo",    color: "#6366f1", group: "Special" },
]

const modeOptions = [
  { label: "Light",  value: "light",  icon: Sun },
  { label: "Dark",   value: "dark",   icon: Moon },
  { label: "System", value: "system", icon: Monitor },
]

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [open, setOpen] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement>(null)

  // Close on outside click
  React.useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  // Active color for the trigger button
  const activeTheme = themes.find(t => t.value === theme)
  const triggerColor = activeTheme?.color ?? "#8b5cf6"

  return (
    <div className="relative" ref={panelRef}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(v => !v)}
        title="Change colour theme"
        className="w-10 h-10 rounded-full glass border border-white/20 hover:border-primary/60 flex items-center justify-center transition-all hover:scale-110 group"
        aria-label="Open theme picker"
      >
        <div
          className="w-5 h-5 rounded-full transition-transform group-hover:rotate-180 duration-500 shadow-md"
          style={{
            background: `conic-gradient(${triggerColor}, #e879f9, #f97316, ${triggerColor})`
          }}
        />
      </button>

      {/* Floating Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute right-0 top-14 z-[9999] w-[320px] glass border border-white/15 rounded-3xl shadow-2xl shadow-black/30 p-5 backdrop-blur-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary" />
                <span className="text-xs font-black uppercase tracking-[0.3em] text-foreground">Colour Palette</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-full glass border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:scale-110 transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mode switcher */}
            <div className="flex gap-2 mb-5 p-1 glass rounded-2xl border border-white/10">
              {modeOptions.map(({ label, value, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    theme === value
                      ? "bg-premium-gradient text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {/* Count badge */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
                Accent Colors
              </span>
              <span className="text-[9px] font-black uppercase tracking-widest text-primary/60 bg-primary/10 px-2 py-0.5 rounded-full">
                {themes.length} options
              </span>
            </div>

            {/* Colour grid */}
            <div className="grid grid-cols-7 gap-2">
              {themes.map(t => {
                const isActive = theme === t.value
                return (
                  <button
                    key={t.value}
                    onClick={() => setTheme(t.value)}
                    title={t.name}
                    className="relative group flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-9 h-9 rounded-full transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg border-2 flex items-center justify-center ${
                        isActive
                          ? "border-white shadow-lg scale-110"
                          : "border-white/20 group-hover:border-white/60"
                      }`}
                      style={{
                        backgroundColor: t.color,
                        boxShadow: isActive ? `0 0 16px ${t.color}88` : undefined
                      }}
                    >
                      {isActive && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                    </div>
                    <span className="text-[8px] font-bold text-muted-foreground/60 group-hover:text-foreground transition-colors truncate w-full text-center leading-none">
                      {t.name}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Active theme display */}
            {activeTheme && (
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full border-2 border-white/30 flex-shrink-0 shadow-lg"
                  style={{ backgroundColor: activeTheme.color, boxShadow: `0 0 12px ${activeTheme.color}66` }}
                />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">Active Theme</p>
                  <p className="text-sm font-black text-foreground">{activeTheme.name}</p>
                </div>
                <div className="ml-auto text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">
                  {resolvedTheme === "dark" ? "🌙 Dark" : "☀️ Light"}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
