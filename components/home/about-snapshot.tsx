"use client"

import Link from "next/link"
import { ArrowRight, Building2, Leaf, Sun, Pickaxe, Users, ShieldCheck } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const highlights = [
  {
    icon: Building2,
    title: "Facility Management",
    description: "Comprehensive building and asset management solutions",
  },
  {
    icon: Sun,
    title: "Solar Energy",
    description: "Renewable power solutions for homes and businesses",
  },
  {
    icon: Leaf,
    title: "Agriculture",
    description: "Quality inputs and modern farming consultancy",
  },
  {
    icon: Pickaxe,
    title: "Mining",
    description: "Responsible extraction and mineral processing",
  },
]

export function AboutSnapshot() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="relative overflow-hidden bg-primary py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary-foreground)/0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
            <ShieldCheck className="h-7 w-7 text-accent" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            Building Nigeria&apos;s Future,
            <br />
            <span className="text-accent">One Industry at a Time</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/70">
            From energy to agriculture, real estate to mining - FHMR delivers
            integrated solutions that drive growth and transform communities
            across West Africa.
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-all hover:border-accent/30 hover:bg-primary-foreground/10"
            >
              <item.icon className="h-10 w-10 text-accent transition-transform group-hover:scale-110" />
              <h3 className="mt-4 text-lg font-semibold text-primary-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent/90"
          >
            Discover Our Story
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-accent" />
              <span>50+ Team Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-accent" />
              <span>4 State Offices</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
