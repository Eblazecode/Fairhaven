"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

export function ContactHero() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)

  return (
    <section className="bg-primary pt-20">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 py-24 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Get In Touch
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
          Contact Us
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
          {
            "We\u2019d love to hear from you. Whether you have a question about our services, need a quote, or want to discuss a partnership\u2014reach out to us."
          }
        </p>
      </div>
    </section>
  )
}
