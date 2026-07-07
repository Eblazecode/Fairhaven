import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutTimeline } from "@/components/about/about-timeline"
import { AboutVisionMission } from "@/components/about/about-vision-mission"
import { AboutValues } from "@/components/about/about-values"
import { AboutPresence } from "@/components/about/about-presence"
import { AboutCertifications } from "@/components/about/about-certifications"

export const metadata: Metadata = {
  title: "About Us - FHMR\u00AE",
  description:
    "Learn about FHMR\u00AE\u2019s growth story, vision, mission, core values, and multi-state operational presence across Nigeria.",
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <AboutTimeline />
        <AboutVisionMission />
        <AboutValues />
        <AboutCertifications />
        <AboutPresence />
      </main>
      <Footer />
    </>
  )
}
