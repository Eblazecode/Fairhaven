"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { MapPin } from "lucide-react"

const locations = [
  {
    city: "Abuja",
    role: "Headquarters",
    detail: "Block A3, Ambassador Albert I Osakwe House, Central Area",
  },
  {
    city: "Lagos",
    role: "Warehouse & Operations",
    detail: "Logistics hub serving the South-West region",
  },
  {
    city: "Ogun",
    role: "Warehouse",
    detail: "Agricultural inputs distribution centre",
  },
  {
    city: "Kano",
    role: "Warehouse",
    detail: "Northern distribution and operations hub",
  },
]

export function AboutPresence() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="bg-primary py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Where We Operate
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            Multi-State Operational Presence
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((loc) => (
            <div
              key={loc.city}
              className="rounded-lg border border-primary-foreground/10 bg-primary-foreground/5 p-6 transition-all hover:bg-primary-foreground/10"
            >
              <MapPin className="h-6 w-6 text-accent" />
              <h3 className="mt-3 text-lg font-bold text-primary-foreground">
                {loc.city}
              </h3>
              <p className="text-sm font-semibold text-accent">{loc.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-primary-foreground/60">
                {loc.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
