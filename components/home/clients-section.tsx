"use client"

import Image from "next/image"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"
import { Star } from "lucide-react"

const clients = [
  { name: "Nigerian Army (NA)", logo: "/images/clients/nigerian-army.jpg" },
  { name: "Mothers 2 Mothers", logo: "/images/clients/mothers-2-mothers.jpg" },
  { name: "GOTNI Leadership Centre", logo: "/images/clients/gotni.jpg" },
  { name: "NAGS-AP (FMARD)", logo: "/images/clients/fmard.jpg" },
  { name: "FISS (FMARD)", logo: "/images/clients/fmard.jpg" },
  { name: "Livena Limited", logo: "/images/clients/livena.jpg" },
  { name: "Chevygracea", logo: "/images/clients/chevygracea.jpg" },
  { name: "Dominaire Pro", logo: "/images/clients/dominaire.jpg" },
  { name: "SOS Children's Village", logo: "/images/clients/sos-children.jpg" },
  { name: "Brooks Realty Africa", logo: "/images/clients/brooks-realty.jpg" },
  { name: "IFAD", logo: "/images/clients/ifad.jpg" },
]

export function ClientsSection() {
  const { ref: clientsRef, isVisible: clientsVisible } = useAnimateOnScroll(0.15)

  // Double the array for seamless infinite scroll
  const doubledClients = [...clients, ...clients]

  return (
    <section className="relative py-28 overflow-hidden bg-background">
      {/* Modern geometric background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div
        ref={clientsRef}
        className={`relative z-10 mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-700 ${
          clientsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Header with modern layout */}
        <div className="flex flex-col items-center lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-4">
              <Star className="h-4 w-4 text-accent fill-accent" />
              <span className="text-sm font-medium tracking-wide text-accent uppercase">
                Trusted Partners
              </span>
            </div>
            <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl text-balance">
              Organizations We
              <br />
              <span className="text-accent">Proudly Serve</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="font-serif text-4xl font-bold text-foreground md:text-5xl">{clients.length}+</p>
              <p className="text-sm text-muted-foreground mt-1">Active Clients</p>
            </div>
            <div className="h-16 w-px bg-border" />
            <div className="text-center">
              <p className="font-serif text-4xl font-bold text-foreground md:text-5xl">100%</p>
              <p className="text-sm text-muted-foreground mt-1">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modern card carousel */}
      <div className="relative z-10">
        {/* Gradient fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-background via-background/80 to-transparent" />

        <div className="flex animate-scroll">
          {doubledClients.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="group relative mx-3 shrink-0 transition-all duration-500"
            >
              {/* Glass card */}
              <div className="relative h-52 w-72 overflow-hidden rounded-3xl border border-border bg-card shadow-sm p-1 transition-all duration-300 group-hover:border-accent/40 group-hover:shadow-xl group-hover:scale-105">
                {/* Inner content area */}
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-[1.25rem] bg-gradient-to-br from-muted/30 to-transparent p-6">
                  {/* Logo container */}
                  <div className="relative h-28 w-full overflow-hidden rounded-xl bg-white/95 p-4 shadow-inner">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="240px"
                      className="object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Client name */}
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-sm font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
                      {client.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="relative z-10 mx-auto mt-16 max-w-4xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    </section>
  )
}
