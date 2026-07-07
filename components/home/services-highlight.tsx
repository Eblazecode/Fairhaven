"use client"

import Link from "next/link"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { ArrowRight, Building, Sun, Home, Wheat, Briefcase, Bug } from "lucide-react"

const featuredServices = [
  {
    icon: Building,
    title: "Facility Management",
    description:
      "Comprehensive maintenance, repairs, and operations management for commercial and institutional facilities.",
    href: "/services#facility-management",
  },
  {
    icon: Sun,
    title: "Solar Energy",
    description:
      "Supplying and installing solar street lights, solar generators, and renewable energy systems.",
    href: "/services#solar-energy",
  },
  {
    icon: Home,
    title: "Real Estate",
    description:
      "Property marketing, promotion, and warehouse rentals with a presence across major commercial hubs.",
    href: "/services#real-estate",
  },
  {
    icon: Wheat,
    title: "Agricultural Inputs",
    description:
      "Supplying seeds, agrochemicals, and fertilizers to support agricultural productivity across Nigeria.",
    href: "/services#agriculture",
  },
  {
    icon: Bug,
    title: "Fumigation",
    description:
      "Environmentally friendly pest and rodent control for residential, commercial, and industrial properties.",
    href: "/services#fumigation",
  },
  {
    icon: Briefcase,
    title: "Business Consultancy",
    description:
      "Strategic advisory, operational support, and capacity development for sustainable growth.",
    href: "/services#consultancy",
  },
]

export function ServicesHighlight() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)

  return (
    <section className="bg-secondary/50 py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              What We Do
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Our Core Services
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Delivering world-class solutions across six key industries, backed by operational excellence and deep local expertise.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            View All Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex flex-col rounded-lg border border-border bg-card p-8 transition-all hover:border-accent/40 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors group-hover:text-accent">
                Learn more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
