"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Globe, MapPin, Layers } from "lucide-react"

const items = [
  {
    icon: Globe,
    title: "Local & International Clients",
    description:
      "Serving a growing portfolio of clients across Nigeria and internationally.",
  },
  {
    icon: MapPin,
    title: "Multi-State Presence",
    description:
      "Headquartered in Abuja with warehouses in Lagos, Ogun, and Kano.",
  },
  {
    icon: Layers,
    title: "Diverse Portfolio",
    description:
      "Operating across 10 industry sectors with specialized teams in each.",
  },
]

export function ExpansionSection() {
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
            Our Reach
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            Expansion Highlights
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-4 rounded-lg border border-primary-foreground/10 bg-primary-foreground/5 p-8 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-primary-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
