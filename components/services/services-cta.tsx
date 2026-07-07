"use client"

import Link from "next/link"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Phone, FileText } from "lucide-react"

export function ServicesCTA() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  return (
    <section className="bg-primary py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 text-center lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base text-primary-foreground/70">
          {
            "Contact us today for a free consultation and discover how FHMR\u00AE can deliver excellence for your organization."
          }
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            <Phone className="h-4 w-4" />
            Speak To Us
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded border border-primary-foreground/20 bg-primary-foreground/5 px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <FileText className="h-4 w-4" />
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  )
}
