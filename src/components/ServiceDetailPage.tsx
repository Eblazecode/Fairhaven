"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBriefcase, faCheckCircle, faClipboardCheck, faIndustry, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import { Cta, PageHero } from "./PublicSections";
import { Loader } from "./Loader";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { useDetailQuery } from "@/store/api";

type Service = {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  icon?: string;
  heroImage?: string;
  description?: string;
  covers?: string[];
  industries?: string[];
  benefits?: string[];
  process?: string[];
  faqs?: { question: string; answer: string }[];
};

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { data, isLoading } = useDetailQuery({ resource: "services", slug });
  const service = data?.item as Service | undefined;

  if (isLoading) return <Loader />;
  if (!service) {
    return (
      <>
        <PageHero title="Service Not Found" eyebrow="FHMR®" description="The requested service could not be found." />
        <Cta />
      </>
    );
  }

  return (
    <>
      <PageHero title={service.title} eyebrow="FHMR® Service" description={service.summary || ""} image={service.heroImage} />

      <section className="section bg-white">
        <Reveal className="container grid items-start gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-teal/20 bg-teal/5 px-4 py-2 text-sm font-bold text-teal">
              <FontAwesomeIcon icon={faBriefcase} />
              <span>{service.icon || "service"}</span>
            </div>

            <h2 className="display text-5xl font-black leading-tight text-navy">Practical Support for {service.title}</h2>
            {service.description && <div className="prose-fhmr mt-6 max-w-none" dangerouslySetInnerHTML={{ __html: service.description }} />}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {(service.benefits || []).map((benefit) => (
                <div key={benefit} className="flex gap-3 rounded-lg border border-slate-200 bg-lightbg p-4">
                  <FontAwesomeIcon icon={faCheckCircle} className="mt-1 text-teal" />
                  <p className="font-semibold text-ink">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="card sticky top-28 p-7">
            <div className="relative mb-6 h-56 overflow-hidden rounded-lg bg-lightbg">
              <SmartImage src={service.heroImage} alt={service.title} fill className="object-cover" />
            </div>
            <h3 className="text-xl font-black text-navy">Need {service.title}?</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Share your requirements, location, timeline, and compliance expectations with FHMR®.</p>
            <Link href="/book-appointment" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded bg-teal px-5 py-4 font-bold text-white">
              Book Appointment <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </aside>
        </Reveal>
      </section>

      <section className="section bg-lightbg">
        <Reveal className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">What It Covers</p>
            <h2 className="display mt-3 text-5xl font-black text-ink">Scope of Service</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(service.covers || []).map((item, index) => (
              <Reveal key={item} delay={index * 0.04}>
                <div className="card h-full p-6">
                  <FontAwesomeIcon icon={faClipboardCheck} className="text-2xl text-teal" />
                  <h3 className="mt-5 font-black text-navy">{item}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">Handled with planning, documentation, supervision, and client-focused reporting.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section navy-grid bg-navy text-white">
        <Reveal className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Who We Serve</p>
            <h2 className="display mt-3 text-5xl font-black">Industries and Client Groups</h2>
            <p className="mt-5 leading-7 text-white/70">FHMR® supports organizations that need structured delivery, reliable field execution, and clear communication across service requirements.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(service.industries || []).map((industry) => (
              <div key={industry} className="rounded-lg border border-white/10 bg-white/8 p-5">
                <FontAwesomeIcon icon={faIndustry} className="text-softteal" />
                <p className="mt-3 font-bold">{industry}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section bg-white">
        <Reveal className="container">
          <p className="eyebrow">How We Work</p>
          <h2 className="display mt-3 text-5xl font-black text-ink">Delivery Process</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {(service.process || []).map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="relative h-full rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-teal text-sm font-black text-white">{index + 1}</span>
                  <h3 className="mt-5 font-black text-navy">{step}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">A clear step that helps keep delivery organized and accountable.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {!!service.faqs?.length && (
        <section className="section bg-lightbg">
          <Reveal className="container">
            <p className="eyebrow">Service FAQ</p>
            <h2 className="display mt-3 text-5xl font-black text-ink">Common Questions</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="card p-6">
                  <FontAwesomeIcon icon={faQuestionCircle} className="text-xl text-teal" />
                  <h3 className="mt-4 font-black text-navy">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      <Cta />
    </>
  );
}
