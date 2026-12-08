import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { ButtonLink } from "@/components/ui/button";

export function ServicesOverview() {
  return (
    <section className="container-page py-24">
      <SectionHeading
        eyebrow="What we do"
        title="SEO, websites and software from one team"
        description={`${services.length} services, one accountable team.`}
      />
      {/* flex + justify-center so the last, shorter row sits in the middle */}
      <div className="mt-14 flex flex-wrap justify-center gap-5">
        {services.map((s, i) => (
          <Reveal
            key={s.slug}
            delay={(i % 4) * 0.06}
            className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
          >
            <ServiceCard service={s} cta="Learn more" />
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <ButtonLink href="/services" variant="outline" size="lg">
          Compare all services
        </ButtonLink>
      </div>
    </section>
  );
}
