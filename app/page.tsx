import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { AboutSnapshot } from "@/components/home/about-snapshot"
import { ValuesSection } from "@/components/home/values-section"
import { ExpansionSection } from "@/components/home/expansion-section"
import { IndustriesSection } from "@/components/home/industries-section"
import { WhyEngageSection } from "@/components/home/why-engage-section"
import { ClientsSection } from "@/components/home/clients-section"
import { HseCTASection } from "@/components/home/hse-cta-section"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSnapshot />
        <ValuesSection />
        <ExpansionSection />
        <IndustriesSection />
        <WhyEngageSection />
        <ClientsSection />
        <HseCTASection />
      </main>
      <Footer />
    </>
  )
}
