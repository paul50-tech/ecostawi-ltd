import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { getPathFromRoute, PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { SERVICE_PAGES, SERVICE_PAGE_ORDER } from '../data/services';
import { Button } from '../components/ui/Button';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import type { ContactPrefill } from './HomePage';

export interface WhatWeDoPageProps {
  onNavigate: (route: RouteId, prefill?: ContactPrefill) => void;
}

export function WhatWeDoPage({ onNavigate }: WhatWeDoPageProps) {
  const resilienceImage = MEDIA_ASSETS['Mpozi-1'];
  const resilienceInlineImage = MEDIA_ASSETS['Kipini-2'];

  return (
    <div>
      {/* 1. Overview Header — Off-white */}
      <section className="eco-section-lg border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <SectionHeader
                as="h1"
                title="What we do"
                lead="We focus on seven connected areas: Nature Restoration & Environmental Conservation; Climate-Smart Agriculture; Climate Technology & Digital Intelligence; Carbon Markets, Climate Finance & Natural Capital; Biodiversity & Ecosystem Intelligence; Community Development & Green Enterprise; and climate resilience integrated across our work."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Six Services Image Card Grid — White */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICE_PAGE_ORDER.map((serviceId, index) => {
              const service = SERVICE_PAGES[serviceId];
              const media = MEDIA_ASSETS[service.cardImageId];

              return (
                <ScrollReveal key={service.id} delay={index * 0.04} className="h-full">
                  <a
                    href={getPathFromRoute(service.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.id);
                    }}
                    className="group eco-card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border-hairline bg-canvas hover:border-border-strong"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900">
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${media.objectPositionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                      <div className="flex flex-col gap-3">
                        <h2 className="type-h3 text-ink-900 transition-colors duration-150 group-hover:text-forest-900">
                          {service.title}
                        </h2>
                        <p className="type-body text-ink-700">{service.intro}</p>
                      </div>
                      <div className="border-t border-border-hairline pt-4">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 transition-colors duration-150 group-hover:text-earth-700">
                          <span>{PRIMARY_CTAS.exploreServices}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Climate Resilience — Off-white with reversed Text Left / Image Right split + Full-width banner */}
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container flex flex-col gap-12 lg:gap-16">
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center gap-5 lg:col-span-6">
                <p className="type-kicker text-earth-700">
                  Integrated Across Our Work
                </p>
                <h2 className="type-h2 text-ink-900">Climate resilience</h2>
                <p className="type-lead max-w-[58ch] text-ink-700">
                  Climate resilience is integrated across our work and built
                  into every project — from site assessment, restoration
                  planning and climate-smart agriculture to digital monitoring,
                  climate finance development, biodiversity and community
                  enterprise.
                </p>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-forest-900 lg:col-span-6">
                <img
                  src={resilienceImage.src}
                  alt={resilienceImage.alt}
                  width={resilienceImage.width}
                  height={resilienceImage.height}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${resilienceImage.objectPositionClass}`}
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-2xl border border-border-hairline bg-forest-900">
              <img
                src={resilienceInlineImage.src}
                alt={resilienceInlineImage.alt}
                width={resilienceInlineImage.width}
                height={resilienceInlineImage.height}
                sizes="100vw"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${resilienceInlineImage.objectPositionClass}`}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Closing CTA — Deep green */}
      <section className="eco-section-md border-t border-canvas/10 bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[60ch] flex-col gap-3">
              <h2 className="type-h2 text-canvas">
                Have an environmental, climate or sustainable agriculture
                challenge?
              </h2>
              <p className="type-lead text-canvas/85">
                Let’s explore a practical way forward.
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:shrink-0">
              <Button
                variant="on-dark"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
              <Button
                variant="on-dark-secondary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('partners')}
              >
                {PRIMARY_CTAS.partnerWithUs}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
