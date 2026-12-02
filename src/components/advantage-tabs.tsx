"use client"

import { useState } from "react"
import { advantages } from "@/lib/content"
import { cn } from "@/lib/utils"

export function AdvantageTabs() {
  const [current, setCurrent] = useState(advantages[0].id)
  const active = advantages.find((item) => item.id === current) ?? advantages[0]

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Преимущества">
        {advantages.map((item) => {
          const selected = item.id === active.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={cn(
                "h-11 rounded-full border px-4 text-sm",
                selected
                  ? "border-copper bg-copper text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-copper"
              )}
              onClick={() => setCurrent(item.id)}
            >
              {item.title}
            </button>
          )
        })}
      </div>
      <div className="mt-6 grid gap-6 rounded-2xl border border-border bg-card p-6 md:grid-cols-5 md:p-8" role="tabpanel">
        <div className="md:col-span-3">
          <h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{active.text}</p>
        </div>
        <ul className="space-y-3 md:col-span-2">
          {active.points.map((point) => (
            <li key={point} className="border-l-2 border-copper pl-3 text-sm leading-6">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
