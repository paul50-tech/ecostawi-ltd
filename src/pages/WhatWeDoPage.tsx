import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { getPathFromRoute, PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { SERVICE_PAGES, SERVICE_PAGE_ORDER } from '../data/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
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
      {/* 1. Overview Header */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <SectionHeader
            as="h1"
            title="What we do"
            lead="We focus on seven connected areas: Nature Restoration & Environmental Conservation; Climate-Smart Agriculture; Climate Technology & Digital Intelligence; Carbon Markets, Climate Finance & Natural Capital; Biodiversity & Ecosystem Intelligence; Community Development & Green Enterprise; and climate resilience integrated across our work."
          />
        </div>
      </section>

      {/* 2. Six Services Image Card Grid */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PAGE_ORDER.map((serviceId, index) => {
              const service = SERVICE_PAGES[serviceId];
              const media = MEDIA_ASSETS[service.cardImageId];

              return (
                <ScrollReveal key={service.id} delay={index * 0.04}>
                  <a
                    href={getPathFromRoute(service.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.id);
                    }}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-hairline bg-canvas transition-colors duration-150 hover:border-border-strong"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-900">
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                      <div className="flex flex-col gap-3">
                        <h2 className="type-h3 text-ink-900 group-hover:text-forest-900">
                          {service.title}
                        </h2>
                        <p className="type-body text-ink-700">{service.intro}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 group-hover:text-terracotta-700">
                        <span>{PRIMARY_CTAS.exploreServices}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Climate Resilience Built Into Every Project */}
      <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
        <div className="eco-container flex flex-col gap-6">
          <ScrollReveal>
            <Card tone="surface" className="overflow-hidden p-0">
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="relative min-h-[240px] bg-forest-900 lg:col-span-5">
                  <img
                    src={resilienceImage.src}
                    alt={resilienceImage.alt}
                    width={resilienceImage.width}
                    height={resilienceImage.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:col-span-7 lg:p-12">
                  <p className="type-kicker text-terracotta-700">
                    Integrated Across Our Work
                  </p>
                  <h2 className="type-h2 text-ink-900">Climate resilience</h2>
                  <p className="type-lead text-ink-700">
                    Climate resilience is integrated across our work and built
                    into every project — from site assessment, restoration
                    planning and climate-smart agriculture to digital monitoring,
                    climate finance development, biodiversity and community
                    enterprise.
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="relative aspect-[16/9] max-h-[420px] w-full overflow-hidden rounded-xl border border-border-hairline bg-forest-900">
              <img
                src={resilienceInlineImage.src}
                alt={resilienceInlineImage.alt}
                width={resilienceInlineImage.width}
                height={resilienceInlineImage.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <section className="eco-section-md bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="type-h2 text-canvas">
                Have an environmental, climate or sustainable agriculture
                challenge?
              </h2>
              <p className="type-lead text-canvas/85">
                Let’s explore a practical way forward.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button
                variant="on-dark"
                size="lg"
                onClick={() => onNavigate('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
              <Button
                variant="on-dark-secondary"
                size="lg"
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
