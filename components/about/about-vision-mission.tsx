"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Eye, Target } from "lucide-react"

export function AboutVisionMission() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="bg-card py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid gap-8 md:grid-cols-2">
          {/* Vision */}
          <div className="rounded-lg border border-border bg-background p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Eye className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-foreground">
              Our Vision
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              To be the foremost diversified conglomerate in Africa, recognized
              globally for operational excellence, innovation, and unwavering
              commitment to delivering value across every industry we serve.
            </p>
          </div>

          {/* Mission */}
          <div className="rounded-lg border border-border bg-background p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
              <Target className="h-5 w-5 text-accent-foreground" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-foreground">
              Our Mission
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              To deliver world-class, sustainable, and cost-effective solutions
              across facility management, agriculture, energy, real estate,
              mining, and consultancy, driven by integrity, professionalism, and
              a commitment to client success.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
