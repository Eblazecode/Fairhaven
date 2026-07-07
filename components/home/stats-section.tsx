"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { useEffect, useState } from "react"

const stats = [
  { label: "Years of Experience", value: 9, suffix: "+" },
  { label: "Projects Executed", value: 120, suffix: "+" },
  { label: "States Covered", value: 12, suffix: "" },
  { label: "Industry Sectors", value: 10, suffix: "" },
]

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number
  suffix: string
  start: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let current = 0
    const step = Math.max(1, Math.floor(target / 40))
    const interval = setInterval(() => {
      current += step
      if (current >= target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(current)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [start, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  const { ref, isVisible } = useAnimateOnScroll(0.2)

  return (
    <section className="relative -mt-16 z-20 mx-auto max-w-6xl px-6 lg:px-8">
      <div
        ref={ref}
        className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border shadow-lg md:grid-cols-4 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 bg-card px-6 py-8 text-center"
          >
            <span className="font-serif text-3xl font-bold text-primary md:text-4xl">
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                start={isVisible}
              />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
