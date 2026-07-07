"use client"

import Image from "next/image"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

export function AboutHero() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)

  return (
    <section className="relative flex min-h-[50vh] items-center overflow-hidden pt-20">
      <Image
        src="/images/about-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div
        ref={ref}
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Who We Are
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
          About FHMR{"\u00AE"}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
          A diversified business group delivering world-class services across
          Nigeria since 2017, with an expanding international client reach.
        </p>
      </div>
    </section>
  )
}
