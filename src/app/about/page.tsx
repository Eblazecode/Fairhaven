"use client";

import { Cta, LogoMarquee, PageHero, Values } from "@/components/PublicSections";
import { Loader } from "@/components/Loader";
import { useListQuery } from "@/store/api";
import { Reveal } from "@/components/Reveal";

const timeline = [
  ["2017", "The Beginning", "FHMR was founded as a business consulting firm in Abuja, providing strategic advisory services to local businesses."],
  ["2018", "Service Expansion", "Expanded into facility management and cleaning services, securing our first government contracts."],
  ["2019", "Agricultural Sector Entry", "Began supplying agricultural inputs including seeds, fertilizers, and agrochemicals across Northern Nigeria."],
  ["2020", "Real Estate & Mining", "Diversified into real estate with warehouse operations and began mineral resource acquisition."],
  ["2021", "Multi-State Operations", "Established warehouse and operational presence in Lagos, Ogun, and Kano."],
  ["2022", "Solar Energy Division", "Launched solar energy division, supplying and installing solar systems for government and private clients."],
  ["2023", "International Reach", "Secured international partnerships and began serving clients beyond Nigeria's borders."],
  ["2025", "10 Industry Sectors", "Operating across 10 diverse industry sectors with certified operations and growing institutional partnerships."]
];

export default function AboutPage() {
  const certifications = useListQuery({ resource: "certifications", params: "limit=20" });
  if (certifications.isLoading) return <Loader />;
  return (
    <>
      <PageHero title="About FHMR®" eyebrow="Who We Are" description="A diversified business group delivering world-class services across Nigeria since 2017, with an expanding international client reach." image="/images/fhmr-hero-consultancy.png" />
      <section className="section bg-lightbg">
        <Reveal className="container text-center">
          <p className="eyebrow">Our Journey</p>
          <h2 className="display mt-3 text-5xl font-black">Growth Story Timeline</h2>
          <div className="mx-auto mt-14 max-w-4xl">
            {timeline.map(([year, title, text], index) => (
              <Reveal key={year} delay={index * 0.04} className={`relative grid gap-6 border-l-2 border-teal/30 pb-12 pl-8 text-left md:grid-cols-[120px_1fr] ${index % 2 ? "" : "md:text-right"}`}>
                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-white bg-teal shadow" />
                <b className="text-teal">{year}</b>
                <div><h3 className="font-black text-navy">{title}</h3><p className="mt-2 text-sm leading-7 text-muted">{text}</p></div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="section bg-white"><Reveal className="container grid gap-8 md:grid-cols-2"><div className="card p-8"><h2 className="display text-4xl font-black">Our Vision</h2><p className="mt-4 leading-7 text-muted">To be the foremost diversified conglomerate in Africa, recognized globally for operational excellence, innovation, and unwavering commitment to delivering value across every industry we serve.</p></div><div className="card p-8"><h2 className="display text-4xl font-black">Our Mission</h2><p className="mt-4 leading-7 text-muted">To deliver world-class, sustainable, and cost-effective solutions across facility management, agriculture, energy, real estate, mining, and consultancy, driven by integrity and client success.</p></div></Reveal></section>
      <Values />
      <LogoMarquee title="Certifications & Permits" eyebrow="Verified & Compliant" items={certifications.data?.items || []} kind="certifications" />
      <section className="section bg-navy text-white"><Reveal className="container text-center"><p className="eyebrow">Where We Operate</p><h2 className="display mt-3 text-5xl font-black">Multi-State Operational Presence</h2><div className="mt-10 grid gap-5 md:grid-cols-4">{["Abuja Headquarters", "Lagos Warehouse & Operations", "Ogun Warehouse", "Kano Warehouse"].map((item, index) => <Reveal delay={index * 0.05} className="rounded-lg border border-white/10 bg-white/8 p-7" key={item}>{item}</Reveal>)}</div></Reveal></section>
      <Cta />
    </>
  );
}
