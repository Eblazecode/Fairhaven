"use client"

import Link from "next/link"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { ShieldCheck, Phone } from "lucide-react"

export function HseCTASection() {
  const { ref: hseRef, isVisible: hseVisible } = useAnimateOnScroll(0.15)
  const { ref: ctaRef, isVisible: ctaVisible } = useAnimateOnScroll(0.15)

  return (
    <>
      {/* HSE Policy */}
      <section className="py-24">
        <div
          ref={hseRef}
          className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
            hseVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="mx-auto max-w-3xl rounded-lg border border-border bg-card p-10 text-center shadow-sm">
            <ShieldCheck className="mx-auto h-10 w-10 text-accent" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-foreground md:text-3xl">
              Our HSE Policy
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Fair Haven Multi Resources Limited is committed to maintaining a
              safe and healthy work environment while minimizing environmental
              impact. We prioritize safety, environmental responsibility, and
              asset protection across all operations.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-24">
        <div
          ref={ctaRef}
          className={`mx-auto max-w-7xl px-6 text-center lg:px-8 transition-all duration-700 ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            Need Help Running A Contract?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/70">
            Partner with FHMR for reliable, professional, and world-class
            service delivery across multiple industries.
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
              href="/services"
              className="inline-flex items-center gap-2 rounded border border-primary-foreground/20 bg-primary-foreground/5 px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
