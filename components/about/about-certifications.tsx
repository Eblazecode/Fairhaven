"use client"

import Image from "next/image"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const certifications = [
  { name: "EHORECON Category A", logo: "/images/certs/ehorecon.jpg" },
  { name: "NEMSA Electrical Installation", logo: "/images/certs/nemsa.jpg" },
  { name: "NESREA Environmental Plan", logo: "/images/certs/nesrea.jpg" },
  { name: "AMAC Pest Control Permit", logo: "/images/certs/amac.jpg" },
  { name: "FMARD FISS Fertilizer Permit", logo: "/images/certs/fmard.jpg" },
  { name: "NAIDA Membership", logo: "/images/certs/naida.jpg" },
  { name: "NSITF Compliance", logo: "/images/certs/nsitf.jpg" },
  { name: "PenCom Pension Certificate", logo: "/images/certs/pencom.jpg" },
  { name: "ITF Training Fund", logo: "/images/certs/itf.jpg" },
]

export function AboutCertifications() {
  const { ref, isVisible } = useAnimateOnScroll(0.15)

  const doubledCertifications = [...certifications, ...certifications]

  return (
    <section className="bg-card py-24 overflow-hidden">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Two Card Layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Card - Text Content */}
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-background p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Verified & Compliant
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              Certifications & Permits
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              FHMR maintains the highest standards of regulatory compliance across all our service areas. Our certifications demonstrate our commitment to quality, safety, and environmental responsibility.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3 text-sm text-foreground">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20">
                  <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Government approved across all sectors
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20">
                  <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Fully insured and pension compliant
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20">
                  <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Environmental standards certified
              </li>
            </ul>
          </div>

          {/* Right Card - Certificate Logo Carousel */}
          <div className="relative flex min-h-[400px] items-center overflow-hidden rounded-2xl border border-border bg-background">
            {/* Left fade */}
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-background to-transparent" />
            {/* Right fade */}
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent" />

            {/* Horizontal scrolling carousel */}
            <div className="flex animate-scroll-slow">
              {doubledCertifications.map((cert, index) => (
                <div
                  key={`${cert.name}-${index}`}
                  className="relative mx-3 h-72 w-64 shrink-0 overflow-hidden rounded-xl border border-border bg-card"
                >
                  <Image
                    src={cert.logo}
                    alt={cert.name}
                    fill
                    sizes="256px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                    <span className="text-sm font-semibold text-white">
                      {cert.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Overlay badge */}
            <div className="absolute bottom-4 right-4 z-20 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground shadow-lg">
              9+ Certifications
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
