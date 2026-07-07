"use client"

import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const timeline = [
  {
    year: "2017",
    title: "The Beginning",
    description:
      "FHMR was founded as a business consulting firm in Abuja, providing strategic advisory services to local businesses.",
  },
  {
    year: "2018",
    title: "Service Expansion",
    description:
      "Expanded into facility management and cleaning services, securing our first government contracts.",
  },
  {
    year: "2019",
    title: "Agricultural Sector Entry",
    description:
      "Began supplying agricultural inputs including seeds, fertilizers, and agrochemicals across Northern Nigeria.",
  },
  {
    year: "2020",
    title: "Real Estate & Mining",
    description:
      "Diversified into real estate with warehouse operations and began mineral resource acquisition.",
  },
  {
    year: "2021",
    title: "Multi-State Operations",
    description:
      "Established warehouse and operational presence in Lagos, Ogun, and Kano, expanding our national footprint.",
  },
  {
    year: "2022",
    title: "Solar Energy Division",
    description:
      "Launched solar energy division, supplying and installing solar systems for government and private clients.",
  },
  {
    year: "2023",
    title: "International Reach",
    description:
      "Secured international partnerships and began serving clients beyond Nigeria\u2019s borders.",
  },
  {
    year: "2025",
    title: "10 Industry Sectors",
    description:
      "Operating across 10 diverse industry sectors with certified operations and growing institutional partnerships.",
  },
]

export function AboutTimeline() {
  const { ref, isVisible } = useAnimateOnScroll(0.1)

  return (
    <section className="py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Our Journey
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Growth Story Timeline
          </h2>
        </div>

        <div className="relative mt-16">
          {/* Center line (desktop) */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border md:block" />
          {/* Left line (mobile) */}
          <div className="absolute left-4 top-0 h-full w-px bg-border md:hidden" />

          <div className="flex flex-col gap-12">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0

              return (
                <div
                  key={item.year}
                  className="relative flex items-start md:items-center"
                >
                  {/* Mobile dot */}
                  <div className="absolute left-4 top-1.5 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-card md:left-1/2">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-10 md:ml-0 md:w-1/2 ${
                      isLeft ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                    }`}
                  >
                    <span className="text-sm font-bold text-accent">
                      {item.year}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
