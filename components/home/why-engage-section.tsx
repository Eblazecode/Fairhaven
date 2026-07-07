"use client"

import Image from "next/image"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Users, CheckCircle2 } from "lucide-react"

const points = [
  "Trained professionals committed to top-tier service",
  "Prioritized recruitment, training, and expertise",
  "Best value for client time and investment",
  "Operational excellence across all engagements",
]

export function WhyEngageSection() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="bg-card py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[4/3] flex-1 overflow-hidden rounded-lg">
            <Image
              src="/images/about-bg.jpg"
              alt="FHMR professional team in action"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/20" />
          </div>

          {/* Content */}
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              {"Why Engage FHMR\u00AE?"}
            </h2>

            <div className="mt-6 flex items-start gap-4 rounded-lg border border-accent/20 bg-accent/5 p-5">
              <Users className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="font-bold text-foreground">
                  Good Human Resource
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {"FHMR\u00AE is driven by trained professionals committed to delivering top-tier service. We prioritize recruitment, training, and expertise to ensure our clients receive the best value for their time and investment."}
                </p>
              </div>
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm text-muted-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
