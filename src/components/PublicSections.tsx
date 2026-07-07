"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faAward, faBriefcase, faBuilding, faCheckCircle, faEnvelope, faLocationDot, faPhone, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { useDetailQuery, useListQuery, useSettingsQuery, useSubmitAppointmentMutation, useSubmitContactMutation } from "@/store/api";
import { Loader } from "./Loader";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import type { LocalArticle } from "@/lib/articleTypes";

const stats = [
  ["9+", "Years in Business"],
  ["120+", "Contracts Delivered"],
  ["12", "States Covered"],
  ["10", "Industry Sectors"],
  ["100%", "Client Satisfaction"]
];

export function HomePage({ localArticles = [] }: { localArticles?: LocalArticle[] }) {
  const hero = useListQuery({ resource: "hero", params: "published=true&limit=10" });
  const services = useListQuery({ resource: "services", params: "published=true&limit=9" });
  const partners = useListQuery({ resource: "partners", params: "published=true&limit=20" });
  const certifications = useListQuery({ resource: "certifications", params: "published=true&limit=20" });
  const posts = useListQuery({ resource: "posts", params: "limit=3" });
  if ([hero, services, partners, certifications].some((item) => item.isLoading)) return <Loader />;
  const localPreviewPosts = localArticles.slice(0, 3).map((article) => ({
    _id: `local-${article.slug}`,
    title: article.title,
    slug: article.slug,
    summary: article.excerpt,
    coverImage: article.image
  }));
  const apiPreviewPosts = posts.data?.items || [];
  const previewPosts = [...localPreviewPosts, ...apiPreviewPosts].slice(0, 3);
  return (
    <>
      <Hero slides={hero.data?.items || []} />
      <Stats />
      <Future services={services.data?.items || []} />
      <Values />
      <Highlights />
      <Industries />
      <WhyChoose />
      <LogoMarquee title="Organizations We Proudly Serve" eyebrow="Trusted Partners" items={partners.data?.items || []} kind="partners" />
      <LogoMarquee title="Verified Certifications & Permits" eyebrow="Compliance" items={certifications.data?.items || []} kind="certifications" />
      <Hse />
      <Preview title="Latest Insights" href="/blog" items={previewPosts} />
      <Cta />
    </>
  );
}

export function Hero({ slides }: { slides: any[] }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 5400 }} loop pagination={{ clickable: true }} className="h-[740px] md:h-[790px]">
        {slides.map((slide) => (
          <SwiperSlide key={slide._id || slide.title}>
            <div className="relative h-full">
              <SmartImage src={slide.imageUrl} alt={slide.title} fill priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/78 to-navy/28" />
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy/90 to-transparent" />
              <div className="absolute inset-0 navy-grid opacity-80" />
              <div className="container relative z-10 flex h-full items-center">
                <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl text-white">
                  <p className="eyebrow mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">{slide.serviceArea}</p>
                  <h1 className="display text-5xl font-black leading-[.95] md:text-7xl lg:text-8xl">{slide.title}</h1>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">{slide.subtitle}</p>
                  <div className="mt-9 flex flex-wrap gap-4">
                    <Link href={slide.primaryHref || "/services"} className="rounded-md bg-teal px-6 py-4 font-bold text-white shadow-xl shadow-teal/20 transition hover:-translate-y-0.5 hover:bg-softteal">{slide.primaryCta || "Explore Services"}</Link>
                    <Link href={slide.secondaryHref || "/contact"} className="rounded-md border border-white/25 bg-white/10 px-6 py-4 font-bold text-white backdrop-blur transition hover:bg-white/15">{slide.secondaryCta || "Speak To Us"}</Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function Stats() {
  return <Reveal className="-mt-16 relative z-10"><div className="container card soft-ring grid grid-cols-2 divide-x divide-y divide-slate-100 md:grid-cols-5 md:divide-y-0">{stats.map(([value, label]) => <div key={label} className="p-7 text-center"><b className="display text-4xl text-navy">{value}</b><p className="mt-1 text-xs font-bold uppercase tracking-[.12em] text-muted">{label}</p></div>)}</div></Reveal>;
}

function Future({ services }: { services: any[] }) {
  return <section className="section navy-grid bg-navy text-white"><Reveal className="container text-center"><p className="eyebrow">What We Do</p><h2 className="display mt-3 text-5xl font-black">Building Nigeria&apos;s Future, One Industry at a Time</h2><p className="mx-auto mt-5 max-w-2xl text-white/72">From energy to agriculture, real estate to mining, FHMR delivers integrated solutions that drive growth and transform communities across West Africa.</p><div className="mt-12 grid gap-5 md:grid-cols-4">{services.slice(0, 4).map((service, index) => <Reveal key={service.slug} delay={index * 0.06}><Link href={`/services/${service.slug}`} className="block rounded-lg border border-white/10 bg-white/8 p-6 text-left transition hover:-translate-y-1 hover:bg-white/12"><FontAwesomeIcon icon={faBuilding} className="text-2xl text-softteal" /><h3 className="mt-5 font-black">{service.title}</h3><p className="mt-3 text-sm leading-6 text-white/68">{service.summary}</p></Link></Reveal>)}</div></Reveal></section>;
}

export function Values() {
  return <section className="section premium-surface"><Reveal className="container text-center"><p className="eyebrow">What Drives Us</p><h2 className="display mt-3 text-5xl font-black text-ink">Core Values</h2><div className="mt-12 grid gap-5 md:grid-cols-5">{["Integrity", "Professionalism", "Innovation", "Excellence", "High-Level Productivity"].map((item, index) => <Reveal key={item} delay={index * 0.05}><div className="card h-full p-7 transition hover:-translate-y-1 hover:shadow-2xl"><FontAwesomeIcon icon={faShieldHalved} className="text-2xl text-teal" /><h3 className="mt-5 font-black">{item}</h3><p className="mt-3 text-sm leading-6 text-muted">We apply this principle to every client relationship, project, and operational decision.</p></div></Reveal>)}</div></Reveal></section>;
}

function Highlights() {
  return <section className="section bg-navy text-white"><Reveal className="container text-center"><p className="eyebrow">Our Reach</p><h2 className="display mt-3 text-5xl font-black">Expansion Highlights</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{["Local & International Clients", "Multi-State Presence", "Diverse Portfolio"].map((item, index) => <Reveal key={item} delay={index * 0.07}><div className="rounded-lg border border-white/10 bg-white/8 p-8"><FontAwesomeIcon icon={faAward} className="text-softteal" /><h3 className="mt-5 font-black">{item}</h3><p className="mt-3 text-sm text-white/68">Serving a growing portfolio with structured systems and reliable operations.</p></div></Reveal>)}</div></Reveal></section>;
}

function Industries() {
  const items = ["Agriculture Organization", "Public Sector Organization", "Healthcare Organization", "Information, Communication & Technology", "Training & Capacity Building", "Energy, Environment & Natural Resources", "Manufacturing", "Wholesale, Retail & Distribution", "Banking, Commercial & Other", "Mining"];
  return <section className="section bg-lightbg"><Reveal className="container text-center"><p className="eyebrow">Where We Operate</p><h2 className="display mt-3 text-5xl font-black">Industry Groups</h2><div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-5">{items.map((item, index) => <Reveal key={item} delay={index * 0.025}><div className="card h-full p-5 text-sm font-bold transition hover:-translate-y-1"><FontAwesomeIcon icon={faBriefcase} className="mb-3 text-teal" /><p>{item}</p></div></Reveal>)}</div></Reveal></section>;
}

function WhyChoose() {
  const reasons = ["Good human resources", "Trained professionals", "Practical solution delivery", "Commitment to client success", "Certified operations", "Multi-sector experience"];
  return <section className="section bg-white"><Reveal className="container grid items-center gap-12 md:grid-cols-2"><div className="relative h-[460px] overflow-hidden rounded-lg soft-ring"><SmartImage src="/images/fhmr-hero-consultancy.png" alt="FHMR team strategy session" fill className="object-cover" /></div><div><p className="eyebrow">Why Choose Us</p><h2 className="display mt-3 text-5xl font-black">Why Engage FHMR®?</h2><div className="mt-8 grid gap-4">{reasons.map((reason) => <div key={reason} className="flex gap-3 rounded-md border border-slate-200 bg-lightbg p-4 transition hover:border-teal/35 hover:bg-white"><FontAwesomeIcon icon={faCheckCircle} className="mt-1 text-teal" /><div><b>{reason}</b><p className="mt-1 text-sm text-muted">Built into our work model for dependable client outcomes.</p></div></div>)}</div></div></Reveal></section>;
}

export function LogoMarquee({ title, eyebrow, items, kind }: { title: string; eyebrow: string; items: any[]; kind: "partners" | "certifications" }) {
  const doubled = [...items, ...items];
  return <section className="section bg-white"><Reveal className="container"><p className="eyebrow">{eyebrow}</p><h2 className="display mt-3 text-5xl font-black">{title}</h2><div className="marquee mt-10"><div className="marquee-track gap-6">{doubled.map((item, index) => <Link href={kind === "partners" ? "/partners" : "/certifications"} key={`${item._id}-${index}`} className="card grid h-44 w-64 shrink-0 place-items-center p-5 text-center transition hover:-translate-y-1"><SmartImage src={item.logoUrl || item.imageUrl} alt={item.name} className="max-h-20 max-w-[160px] object-contain" width={180} height={90} /><p className="text-sm font-bold text-navy">{item.name}</p></Link>)}</div></div></Reveal></section>;
}

function Hse() {
  return <section className="section bg-lightbg"><Reveal className="container"><div className="card mx-auto max-w-3xl p-10 text-center"><FontAwesomeIcon icon={faShieldHalved} className="text-3xl text-teal" /><h2 className="display mt-5 text-4xl font-black">Our HSE Policy</h2><p className="mt-4 leading-7 text-muted">Fair Haven Multi Resources Limited is committed to maintaining a safe and healthy work environment while minimizing environmental impact.</p></div></Reveal></section>;
}

export function Preview({ title, href, items }: { title: string; href: string; items: any[] }) {
  return <section className="section bg-white"><Reveal className="container"><div className="mb-8 flex items-end justify-between"><h2 className="display text-5xl font-black">{title}</h2><Link href={href} className="font-bold text-teal">View All <FontAwesomeIcon icon={faArrowRight} /></Link></div><div className="grid gap-6 md:grid-cols-3">{items.map((item, index) => <Reveal key={item._id} delay={index * 0.06}><Link href={`${href}/${item.slug}`} className="card block overflow-hidden transition hover:-translate-y-1"><div className="relative h-52">{item.coverImage && <SmartImage src={item.coverImage} alt={item.title} fill className="object-cover" />}</div><div className="p-6"><h3 className="font-black text-navy">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p></div></Link></Reveal>)}</div></Reveal></section>;
}

export function Cta() {
  return <section className="section navy-grid bg-navy text-center text-white"><Reveal className="container"><h2 className="display text-5xl font-black">Need Help Running A Contract?</h2><p className="mx-auto mt-4 max-w-xl text-white/72">Partner with FHMR® for reliable, professional, and world-class service delivery across multiple industries.</p><div className="mt-8 flex justify-center gap-4"><Link href="/book-appointment" className="rounded bg-teal px-6 py-4 font-bold transition hover:bg-softteal">Speak To Us</Link><Link href="/contact" className="rounded border border-white/20 px-6 py-4 font-bold transition hover:bg-white/10">Request a Quote</Link></div></Reveal></section>;
}

export function ListingPage({ resource, title, eyebrow, description }: { resource: string; title: string; eyebrow: string; description: string }) {
  const { data, isLoading } = useListQuery({ resource, params: "limit=50" });
  if (isLoading) return <Loader />;
  const items = data?.items || [];
  return <><PageHero title={title} eyebrow={eyebrow} description={description} /><section className="section bg-lightbg"><div className="container grid gap-6 md:grid-cols-3">{items.map((item: any, index: number) => <Reveal key={item._id} delay={index * 0.04}><Link href={["services", "posts"].includes(resource) ? `/${resource === "posts" ? "blog" : resource}/${item.slug}` : `/${resource}`} className="card block h-full overflow-hidden p-6 transition hover:-translate-y-1">{(item.coverImage || item.imageUrl || item.logoUrl) && <SmartImage src={item.coverImage || item.imageUrl || item.logoUrl} alt={item.title || item.name} className="mb-5 h-44 w-full rounded object-contain bg-white" width={500} height={260} />}<h2 className="text-xl font-black text-navy">{item.title || item.name || item.question}</h2><p className="mt-3 text-sm leading-6 text-muted">{item.summary || item.description}</p></Link></Reveal>)}</div></section></>;
}

export function DetailPage({ resource, slug }: { resource: string; slug: string }) {
  const { data, isLoading } = useDetailQuery({ resource, slug });
  if (isLoading) return <Loader />;
  const item = data?.item;
  return <><PageHero title={item?.title || item?.name} eyebrow={item?.category || "FHMR®"} description={item?.summary || item?.description || ""} image={item?.coverImage || item?.heroImage || item?.imageUrl} /><section className="section bg-white"><Reveal className="container grid gap-10 md:grid-cols-[1fr_320px]"><article className="prose-fhmr max-w-none" dangerouslySetInnerHTML={{ __html: item?.content || item?.description || "" }} /><aside className="card h-fit p-6"><h3 className="font-black text-navy">Next Step</h3><p className="mt-3 text-sm leading-6 text-muted">Speak with FHMR® about requirements, compliance, and delivery scope.</p><Link href="/book-appointment" className="mt-5 inline-block rounded bg-teal px-5 py-3 font-bold text-white">Book Appointment</Link></aside></Reveal></section><Cta /></>;
}

export function PageHero({ title, eyebrow, description, image }: { title: string; eyebrow: string; description: string; image?: string }) {
  return <section className="relative overflow-hidden bg-navy py-32 text-white">{image && <SmartImage src={image} alt={title} fill className="object-cover opacity-28" />}<div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/86 to-navy/45" /><div className="absolute inset-0 navy-grid opacity-70" /><Reveal className="container relative z-10"><p className="eyebrow">{eyebrow}</p><h1 className="display mt-4 max-w-4xl text-5xl font-black leading-none md:text-7xl">{title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/74">{description}</p></Reveal></section>;
}

export function ContactPage({ appointment = false }: { appointment?: boolean }) {
  const settings = useSettingsQuery();
  const [submitContact] = useSubmitContactMutation();
  const [submitAppointment] = useSubmitAppointmentMutation();
  if (settings.isLoading) return <Loader />;
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    appointment ? await submitAppointment(body) : await submitContact(body);
    event.currentTarget.reset();
  }
  return <><PageHero title={appointment ? "Book Appointment" : "Contact Us"} eyebrow={appointment ? "Schedule a Meeting" : "Get In Touch"} description={appointment ? "Tell us the service you need and your preferred meeting time." : "Reach out for quotes, partnerships, services, and operational support."} image="/images/fhmr-hero-consultancy.png" /><section className="section bg-lightbg"><Reveal className="container grid gap-10 md:grid-cols-[.8fr_1.2fr]"><div><h2 className="display text-4xl font-black">Our Office</h2><div className="mt-8 grid gap-5 text-muted"><p><FontAwesomeIcon icon={faLocationDot} className="mr-3 text-teal" />{settings.data?.item?.address}</p><p><FontAwesomeIcon icon={faPhone} className="mr-3 text-teal" />{settings.data?.item?.phone}</p><p><FontAwesomeIcon icon={faEnvelope} className="mr-3 text-teal" />{settings.data?.item?.email}</p></div></div><form onSubmit={onSubmit} className="card grid gap-4 p-7"><h2 className="display text-4xl font-black">{appointment ? "Appointment Details" : "Send Us a Message"}</h2><div className="grid gap-4 md:grid-cols-2"><input name="fullName" required placeholder="Full name" className="rounded border p-3" /><input name="email" required placeholder="Email address" className="rounded border p-3" /><input name="phone" placeholder="Phone number" className="rounded border p-3" /><input name={appointment ? "company" : "subject"} placeholder={appointment ? "Company / organization" : "Subject"} className="rounded border p-3" />{appointment && <><input name="service" placeholder="Service of interest" className="rounded border p-3" /><input name="preferredDate" type="date" className="rounded border p-3" /><input name="preferredTime" type="time" className="rounded border p-3" /></>}</div><textarea name="message" rows={6} placeholder="Message" className="rounded border p-3" /><button className="rounded bg-teal px-5 py-4 font-bold text-white">{appointment ? "Book Appointment" : "Send Message"}</button></form></Reveal><Reveal className="container mt-10"><iframe title="FHMR office map" className="h-[420px] w-full rounded-lg border-0" src="https://www.google.com/maps?q=Central%20Area%20Abuja&output=embed" /></Reveal></section></>;
}
