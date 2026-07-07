"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Phone } from "lucide-react"
import { useEffect, useState } from "react"

const rotatingTexts = [
  "Facility Management",
  "Real Estate Development",
  "Solar Energy Solutions",
  "Agricultural Innovation",
  "Mining Operations",
  "Business Consultancy",
]

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rotatingTexts.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen bg-primary/5 px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-32">
      {/* Single Big Card */}
      <div className="relative mx-auto h-[calc(100vh-10rem)] max-w-[1600px] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl sm:h-[calc(100vh-12rem)] lg:h-[calc(100vh-14rem)]">
        {/* Background Image */}
        <Image
          src="/images/hero-new.jpg"
          alt="FHMR corporate operations"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />

        {/* Rotating globe in background */}
        <div className="absolute inset-0 flex items-center justify-end overflow-hidden opacity-20">
          <div className="relative -mr-40 h-[800px] w-[800px] animate-spin-slow lg:-mr-20 lg:h-[1000px] lg:w-[1000px]">
            <svg className="h-full w-full" viewBox="0 0 400 400">
              <defs>
                <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="white" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="180" fill="none" stroke="url(#globeGradient)" strokeWidth="1.5" />
              <ellipse cx="200" cy="200" rx="180" ry="45" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <ellipse cx="200" cy="200" rx="180" ry="90" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <ellipse cx="200" cy="200" rx="180" ry="135" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <ellipse cx="200" cy="200" rx="45" ry="180" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <ellipse cx="200" cy="200" rx="90" ry="180" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <ellipse cx="200" cy="200" rx="135" ry="180" fill="none" stroke="url(#globeGradient)" strokeWidth="1" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="url(#globeGradient)" strokeWidth="1" />
              <line x1="20" y1="200" x2="380" y2="200" stroke="url(#globeGradient)" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-16">
          {/* Top Section - Main Content */}
          <div className="flex flex-1 flex-col justify-center">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Delivering Excellence in
              </h1>

              {/* Rotating text */}
              <div className="relative mt-2 h-12 overflow-hidden sm:h-14 md:h-16 lg:h-20">
                {rotatingTexts.map((text, index) => (
                  <span
                    key={text}
                    className={`absolute left-0 top-0 block whitespace-nowrap font-serif text-3xl font-bold text-accent transition-all duration-500 ease-in-out sm:text-4xl md:text-5xl lg:text-6xl ${
                      index === currentIndex
                        ? "translate-y-0 opacity-100"
                        : index === (currentIndex - 1 + rotatingTexts.length) % rotatingTexts.length
                        ? "-translate-y-full opacity-0"
                        : "translate-y-full opacity-0"
                    }`}
                  >
                    {text}
                  </span>
                ))}
              </div>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Fair Haven Multi Resources Limited is a diversified business group
                providing world-class services across Nigeria and beyond.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent/90"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/20"
                >
                  <Phone className="h-4 w-4" />
                  Contact Us
                </Link>
              </div>

              {/* Progress dots */}
              <div className="mt-8 flex gap-2">
                {rotatingTexts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-accent"
                        : "w-1.5 bg-primary-foreground/30 hover:bg-primary-foreground/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Spacer */}
          <div className="mt-auto pt-6" />
        </div>
      </div>
    </section>
  )
}
