"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import {
  Building,
  SprayCan,
  Package,
  Bug,
  Mountain,
  Home,
  Sun,
  Wheat,
  Briefcase,
} from "lucide-react"

const services = [
  {
    id: "facility-management",
    icon: Building,
    title: "Facility Management",
    description:
      "Comprehensive maintenance, repairs, and operations management for commercial and institutional facilities, ensuring seamless day-to-day operations.",
    features: [
      "Preventive & corrective maintenance",
      "Building systems management",
      "Operational support services",
    ],
  },
  {
    id: "cleaning-supplies",
    icon: SprayCan,
    title: "Cleaning Supplies",
    description:
      "Professional-grade detergents, disinfectants, and cleaning equipment for healthcare, education, hospitality, and corporate sectors.",
    features: [
      "Healthcare-grade disinfectants",
      "Industrial cleaning equipment",
      "Eco-friendly products",
    ],
  },
  {
    id: "consumables",
    icon: Package,
    title: "Consumables",
    description:
      "Paper products, sanitary items, soap, and hygiene supplies procured and delivered at scale for institutional clients.",
    features: [
      "Bulk procurement",
      "Hygiene product lines",
      "Regular supply schedules",
    ],
  },
  {
    id: "fumigation",
    icon: Bug,
    title: "Fumigation",
    description:
      "Environmentally friendly pest and rodent control services for residential, commercial, and industrial properties.",
    features: [
      "Eco-friendly pest control",
      "Rodent elimination",
      "Scheduled maintenance programs",
    ],
  },
  {
    id: "mining",
    icon: Mountain,
    title: "Mining",
    description:
      "Purchasing and possessing mineral resources in Nigeria for export, with compliance to all regulatory standards.",
    features: [
      "Mineral resource acquisition",
      "Export facilitation",
      "Regulatory compliance",
    ],
  },
  {
    id: "real-estate",
    icon: Home,
    title: "Real Estate",
    description:
      "Property marketing, promotion, and warehouse rentals with a presence across major commercial hubs in Nigeria.",
    features: [
      "Property marketing",
      "Warehouse rentals",
      "Multi-city portfolio",
    ],
  },
  {
    id: "solar-energy",
    icon: Sun,
    title: "Solar Energy",
    description:
      "Supplying and installing solar street lights, solar generators, and renewable energy systems for government and private clients.",
    features: [
      "Solar street lights",
      "Solar generator systems",
      "Installation & maintenance",
    ],
  },
  {
    id: "agriculture",
    icon: Wheat,
    title: "Agricultural Inputs",
    description:
      "Supplying seeds, agrochemicals, and fertilizers (organic & inorganic) to support agricultural productivity across Nigeria.",
    features: [
      "Certified seed supply",
      "Agrochemical distribution",
      "Fertilizer (organic & inorganic)",
    ],
  },
  {
    id: "consultancy",
    icon: Briefcase,
    title: "Business Management & Consultancy",
    description:
      "Strategic advisory, operational support, and capacity development for organizations seeking sustainable growth.",
    features: [
      "Strategic advisory",
      "Operational restructuring",
      "Capacity development",
    ],
  },
]

export function ServicesGrid() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)

  return (
    <section className="py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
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
              <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
