import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { getPathFromRoute, type RouteId } from '../data/navigation';
import { SERVICE_PAGES, type ServiceRouteId } from '../data/services';
import { Button, TextLink } from '../components/ui/Button';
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
  const hasTechNote = Boolean(service.technologyNote);
  const relatedBgClass = hasTechNote ? 'bg-surface' : 'bg-canvas';

  return (
    <div>
      {/* 1. Hero Image and Headline */}
      <section aria-label={service.title}>
        <ImageOverlay
          imageSrc={heroMedia.src}
          imageAlt={heroMedia.alt}
          imageWidth={heroMedia.width}
          imageHeight={heroMedia.height}
          scrim="hero"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[440px] md:min-h-[540px]"
          imageClassName={heroMedia.objectPositionClass}
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-14 sm:py-20 lg:py-24">
            <div className="flex max-w-[65ch] flex-col gap-5">
              <a
                href={getPathFromRoute('what-we-do')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('what-we-do');
                }}
                className="inline-flex min-h-[44px] w-fit flex-wrap items-center gap-2 py-1.5 text-sm font-medium text-earth-100 hover:text-white focus-visible:outline-earth-100 transition-colors"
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

      {/* 2. Intro & Inline Photography — Off-white */}
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container flex flex-col gap-12 lg:gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="max-w-[54ch] font-serif text-[1.375rem] font-normal leading-[1.48] text-forest-950 sm:text-[1.625rem] lg:text-[1.75rem]">
                {service.intro}
              </p>
            </div>
          </div>

          {service.inlineImageIds.length > 0 && (
            <div
              className={
                service.inlineImageIds.length === 1
                  ? 'grid grid-cols-1'
                  : service.inlineImageIds.length === 2
                    ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8'
                    : service.inlineImageIds.length === 3
                      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8'
                      : 'grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8'
              }
            >
              {service.inlineImageIds.map((imageId, index) => {
                const media = MEDIA_ASSETS[imageId];
                const isSingle = service.inlineImageIds.length === 1;
                const isThreeGrid = service.inlineImageIds.length === 3;
                const isFiveGrid = service.inlineImageIds.length === 5;
                // Balanced editorial layouts: 5 photos = 1 lead + 2x2; 3 photos = 2 + 1 full span at 768px
                const colSpanClass = isFiveGrid
                  ? index === 0
                    ? 'md:col-span-12'
                    : 'md:col-span-6'
                  : isThreeGrid && index === 2
                    ? 'sm:col-span-2 lg:col-span-1'
                    : '';

                const imageSizes =
                  isSingle || (isFiveGrid && index === 0)
                    ? '100vw'
                    : isThreeGrid
                      ? index === 2
                        ? '(min-width: 1024px) 33vw, 100vw'
                        : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
                      : '(min-width: 768px) 50vw, 100vw';

                return (
                  <ScrollReveal
                    key={imageId}
                    delay={index * 0.04}
                    className={colSpanClass}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-2xl border border-border-hairline bg-forest-900 ${
                        isSingle || (isFiveGrid && index === 0)
                          ? 'aspect-[16/9] max-h-[560px]'
                          : isThreeGrid && index === 2
                            ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10]'
                            : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        sizes={imageSizes}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${media.objectPositionClass}`}
                      />
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Services List — White Asymmetric 12-Col Hairline Grid */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[108px]">
                <SectionHeader title="Services" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {service.services.map((item, index) => {
                  const itemNum = String(index + 1).padStart(2, '0');
                  return (
                    <ScrollReveal key={item} delay={index * 0.03}>
                      <div className="flex h-full flex-col gap-3 border-t border-border-strong/70 py-6 sm:py-7">
                        <span
                          className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-700"
                          aria-hidden="true"
                        >
                          {itemNum}
                        </span>
                        <h2 className="type-h4 text-ink-900">{item}</h2>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Conditional "Our approach" — Deep Green Full-Width Band */}
      {service.approach && (
        <section className="eco-section-lg bg-forest-900 text-canvas">
          <div className="eco-container">
            <ScrollReveal>
              {service.approachImageId ? (
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="flex flex-col justify-center gap-5 lg:col-span-6">
                    <p className="type-kicker text-earth-100">Our approach</p>
                    <p className="max-w-[50ch] font-serif text-[1.375rem] font-normal leading-[1.45] text-canvas sm:text-[1.625rem]">
                      {service.approach}
                    </p>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-forest-950 lg:col-span-6">
                    <img
                      src={MEDIA_ASSETS[service.approachImageId].src}
                      alt={MEDIA_ASSETS[service.approachImageId].alt}
                      width={MEDIA_ASSETS[service.approachImageId].width}
                      height={MEDIA_ASSETS[service.approachImageId].height}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${MEDIA_ASSETS[service.approachImageId].objectPositionClass}`}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                  <div className="lg:col-span-4">
                    <p className="type-kicker text-earth-100">Our approach</p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="max-w-[52ch] font-serif text-[1.375rem] font-normal leading-[1.48] text-canvas sm:text-[1.625rem]">
                      {service.approach}
                    </p>
                  </div>
                </div>
              )}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 4b. Conditional Technology Note — Off-white Asymmetric Split */}
      {service.technologyNote && (
        <section className="eco-section-lg bg-canvas">
          <div className="eco-container">
            <ScrollReveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="type-kicker text-earth-700">Technology note</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="type-lead max-w-[62ch] text-ink-900">
                    {service.technologyNote}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 5. Related Services Row */}
      <section className={`eco-section-lg ${relatedBgClass}`}>
        <div className="eco-container flex flex-col gap-12">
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
                  className={`group eco-card-hover flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-hairline p-6 hover:border-border-strong sm:p-7 sm:last:col-span-2 lg:last:col-span-1 ${
                    relatedBgClass === 'bg-surface' ? 'bg-canvas' : 'bg-surface'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    <h3 className="type-h3 text-ink-900 transition-colors duration-150 group-hover:text-forest-900">
                      {related.title}
                    </h3>
                    <p className="type-small text-ink-700">{related.headline}</p>
                  </div>
                  <div className="border-t border-border-hairline pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 transition-colors duration-150 group-hover:text-earth-700">
                      <span>Explore Our Services</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA Band — Deep Pine Green */}
      <section className="eco-section-md border-t border-canvas/10 bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[60ch] flex-col gap-2">
              <p className="type-kicker text-earth-100">{service.title}</p>
              <h2 className="type-h2 text-canvas">{service.headline}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <Button
                variant="on-dark"
                size="lg"
                className="w-full sm:w-auto"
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
