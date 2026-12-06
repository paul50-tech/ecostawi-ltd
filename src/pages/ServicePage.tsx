import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { getPathFromRoute, type RouteId } from '../data/navigation';
import { SERVICE_PAGES, type ServiceRouteId } from '../data/services';
import { Button, TextLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import type { ContactPrefill } from './HomePage';

export interface ServicePageProps {
  serviceId: ServiceRouteId;
  onNavigate: (route: RouteId, prefill?: ContactPrefill) => void;
}

export function ServicePage({ serviceId, onNavigate }: ServicePageProps) {
  const service = SERVICE_PAGES[serviceId];
  const heroMedia = MEDIA_ASSETS[service.heroImageId];

  return (
    <div>
      {/* 1. Hero Image and Headline */}
      <section aria-label={service.title}>
        <ImageOverlay
          imageSrc={heroMedia.src}
          imageAlt={heroMedia.alt}
          imageWidth={heroMedia.width}
          imageHeight={heroMedia.height}
          scrim="left"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[420px] md:min-h-[500px]"
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-12 sm:py-16 lg:py-20">
            <div className="flex max-w-3xl flex-col gap-5">
              <a
                href={getPathFromRoute('what-we-do')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('what-we-do');
                }}
                className="inline-flex w-fit flex-wrap items-center gap-2 text-sm font-medium text-amber-100 hover:text-white focus-visible:outline-amber-100 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>What We Do</span>
                <span aria-hidden="true">·</span>
                <span>{service.title}</span>
              </a>
              <h1 className="type-display text-canvas">{service.headline}</h1>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. Intro & Inline Photography */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container flex flex-col gap-10">
          <div className="max-w-3xl">
            <p className="font-serif text-xl font-normal leading-[1.5] text-ink-900 sm:text-2xl">
              {service.intro}
            </p>
          </div>

          {service.inlineImageIds.length > 0 && (
            <div
              className={
                service.inlineImageIds.length === 1
                  ? 'grid grid-cols-1'
                  : service.inlineImageIds.length === 2
                    ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
                    : service.inlineImageIds.length === 3
                      ? 'grid grid-cols-1 gap-6 md:grid-cols-3'
                      : 'grid grid-cols-1 gap-6 md:grid-cols-6'
              }
            >
              {service.inlineImageIds.map((imageId, index) => {
                const media = MEDIA_ASSETS[imageId];
                const isSingle = service.inlineImageIds.length === 1;
                const isFiveGrid = service.inlineImageIds.length === 5;
                const colSpanClass = isFiveGrid
                  ? index < 3
                    ? 'md:col-span-2'
                    : 'md:col-span-3'
                  : '';

                return (
                  <ScrollReveal
                    key={imageId}
                    delay={index * 0.04}
                    className={colSpanClass}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl border border-border-hairline bg-forest-900 ${
                        isSingle
                          ? 'aspect-[16/9] max-h-[480px]'
                          : 'aspect-[16/9]'
                      }`}
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Services Grid (one small card per item) */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="Services" divider />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.services.map((item, index) => {
              const itemNum = String(index + 1).padStart(2, '0');
              return (
                <ScrollReveal key={item} delay={index * 0.03}>
                  <Card
                    tone="muted"
                    className="flex h-full flex-col justify-between gap-4 p-6"
                  >
                    <span
                      className="font-mono text-xs font-medium tabular-nums text-terracotta-700"
                      aria-hidden="true"
                    >
                      {itemNum}
                    </span>
                    <h2 className="type-h4 text-ink-900">{item}</h2>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Conditional "Our approach" Panel (only when provided in copy) */}
      {service.approach && (
        <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
          <div className="eco-container">
            <ScrollReveal>
              {service.approachImageId ? (
                <Card tone="forest" className="overflow-hidden p-0">
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div className="flex flex-col justify-center gap-4 p-8 sm:p-10 lg:col-span-7 lg:p-12">
                      <p className="type-kicker text-amber-100">Our approach</p>
                      <p className="font-serif text-xl font-normal leading-[1.45] text-canvas sm:text-2xl">
                        {service.approach}
                      </p>
                    </div>
                    <div className="relative min-h-[240px] bg-forest-950 lg:col-span-5 lg:min-h-[300px]">
                      <img
                        src={MEDIA_ASSETS[service.approachImageId].src}
                        alt={MEDIA_ASSETS[service.approachImageId].alt}
                        width={MEDIA_ASSETS[service.approachImageId].width}
                        height={MEDIA_ASSETS[service.approachImageId].height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </Card>
              ) : (
                <Card tone="forest" className="p-8 sm:p-10 lg:p-12">
                  <div className="flex max-w-3xl flex-col gap-4">
                    <p className="type-kicker text-amber-100">Our approach</p>
                    <p className="font-serif text-xl font-normal leading-[1.45] text-canvas sm:text-2xl">
                      {service.approach}
                    </p>
                  </div>
                </Card>
              )}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 4b. Conditional Technology Note (only on Digital Intelligence) */}
      {service.technologyNote && (
        <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
          <div className="eco-container">
            <ScrollReveal>
              <Card tone="surface" className="p-8 sm:p-10">
                <div className="flex max-w-3xl flex-col gap-3">
                  <p className="type-kicker text-terracotta-700">
                    Technology note
                  </p>
                  <p className="type-lead text-ink-900">
                    {service.technologyNote}
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 5. Related Services Row */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader
            title="Related services"
            action={
              <TextLink
                href={getPathFromRoute('what-we-do')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('what-we-do');
                }}
              >
                All Services
              </TextLink>
            }
            divider
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.relatedIds.map((relatedId) => {
              const related = SERVICE_PAGES[relatedId];
              return (
                <a
                  key={related.id}
                  href={getPathFromRoute(related.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(related.id);
                  }}
                  className="group flex h-full flex-col justify-between gap-5 rounded-xl border border-border-hairline bg-surface p-6 transition-colors duration-150 hover:border-border-strong"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="type-h3 text-ink-900 group-hover:text-forest-900">
                      {related.title}
                    </h3>
                    <p className="type-small text-ink-700">{related.headline}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 group-hover:text-terracotta-700">
                    <span>Explore Our Services</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA Band with Page-Specific Button */}
      <section className="eco-section-md bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-2">
              <p className="type-kicker text-amber-100">{service.title}</p>
              <h2 className="type-h2 text-canvas">{service.headline}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button
                variant="on-dark"
                size="lg"
                onClick={() =>
                  onNavigate('contact', {
                    serviceArea: service.id,
                  })
                }
              >
                {service.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
