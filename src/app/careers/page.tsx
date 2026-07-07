import { PageHero, Cta } from "@/components/PublicSections";

export default function CareersPage() {
  return <><PageHero title="Careers" eyebrow="Join FHMR®" description="Current job openings and career opportunities will be published here as they become available." /><section className="section bg-lightbg"><div className="container card p-10 text-center"><h2 className="display text-3xl font-black">No Current Openings</h2><p className="mt-3 text-muted">Please check back for future roles across operations, administration, field services, and project support.</p></div></section><Cta /></>;
}

