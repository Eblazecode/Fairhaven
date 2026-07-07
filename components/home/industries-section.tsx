"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import {
  Wheat,
  Landmark,
  Heart,
  Cpu,
  GraduationCap,
  Zap,
  Factory,
  ShoppingCart,
  Building2,
  Mountain,
} from "lucide-react"

const industries = [
  { icon: Wheat, label: "Agricultural Organizations" },
  { icon: Landmark, label: "Public Sector Organizations" },
  { icon: Heart, label: "Not-for-Profit Organizations" },
  { icon: Cpu, label: "Information, Communication & Technology" },
  { icon: GraduationCap, label: "Training & Capacity Building" },
  { icon: Zap, label: "Energy, Environment & Natural Services" },
  { icon: Factory, label: "Manufacturing" },
  { icon: ShoppingCart, label: "Wholesale, Retail & Distribution" },
  { icon: Building2, label: "Building Construction & Real Estate" },
  { icon: Mountain, label: "Mining" },
]

export function IndustriesSection() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="py-24">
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
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Industry Groups
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind) => (
            <div
              key={ind.label}
              className="group flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-accent/40 hover:shadow-md"
            >
              <ind.icon className="h-8 w-8 text-primary transition-colors group-hover:text-accent" />
              <span className="text-xs font-semibold leading-snug text-foreground">
                {ind.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
