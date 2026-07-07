"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Shield, Briefcase, Lightbulb, Award, TrendingUp } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Integrity",
    text: "We operate with honesty and transparency, building trust with every stakeholder.",
  },
  {
    icon: Briefcase,
    title: "Professionalism",
    text: "We uphold the highest standards of business conduct in all our engagements.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We embrace modern solutions and creative thinking to drive results.",
  },
  {
    icon: Award,
    title: "Excellence",
    text: "We strive for the highest quality benchmarks in every deliverable.",
  },
  {
    icon: TrendingUp,
    title: "High-Level Productivity",
    text: "We maximize output and value for every project and partnership.",
  },
]

export function AboutValues() {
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
            Guiding Principles
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Core Values
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v) => (
            <div
              key={v.title}
              className="flex flex-col items-center rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-accent/40 hover:shadow-md"
            >
              <v.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-3 text-sm font-bold text-foreground">
                {v.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
