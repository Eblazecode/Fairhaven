"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Shield, Briefcase, Lightbulb, Award, TrendingUp } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "Unwavering commitment to honesty and transparency in every engagement.",
  },
  {
    icon: Briefcase,
    title: "Professionalism",
    description: "Consistently delivering to the highest standards of business conduct.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing modern solutions to solve complex industry challenges.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Setting benchmarks for quality in every service we provide.",
  },
  {
    icon: TrendingUp,
    title: "High-Level Productivity",
    description: "Maximizing output and value for every client engagement.",
  },
]

export function ValuesSection() {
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
            What Drives Us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Our Core Values
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v) => (
            <div
              key={v.title}
              className="group flex flex-col items-center rounded-lg border border-border bg-card px-6 py-8 text-center transition-all hover:border-accent/40 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-foreground">
                {v.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
