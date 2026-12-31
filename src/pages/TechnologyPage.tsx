import { ArrowDown, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import type { ContactPrefill } from './HomePage';

export interface TechnologyPageProps {
  onNavigate: (route: RouteId, prefill?: ContactPrefill) => void;
}

const APPROACH_FLOW = [
  { step: '01', label: 'Field records' },
  { step: '02', label: 'Geospatial information' },
  { step: '03', label: 'Monitoring workflows' },
  { step: '04', label: 'Clear reporting' },
] as const;

const TECHNOLOGY_MODULES = [
  { number: '01', title: 'Field operations' },
  { number: '02', title: 'Geospatial intelligence' },
  { number: '03', title: 'Restoration and nursery records' },
  { number: '04', title: 'Farm intelligence' },
  { number: '05', title: 'Carbon and nature project data' },
  { number: '06', title: 'Biodiversity records' },
  { number: '07', title: 'Client reporting' },
] as const;

export function TechnologyPage({ onNavigate }: TechnologyPageProps) {
  const headerMedia = MEDIA_ASSETS['DJI_0151-2'];

  return (
    <div>
      {/* 1. Header Image & Overview */}
      <section aria-label="Digital intelligence grounded in field realities">
        <ImageOverlay
          imageSrc={headerMedia.src}
          imageAlt={headerMedia.alt}
          imageWidth={headerMedia.width}
          imageHeight={headerMedia.height}
          scrim="hero"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[440px] md:min-h-[540px]"
          imageClassName={headerMedia.objectPositionClass}
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-14 sm:py-20 lg:py-24">
            <div className="flex max-w-[65ch] flex-col gap-6">
              <h1 className="type-display text-canvas">
                Digital intelligence grounded in field realities.
              </h1>
              <p className="type-lead text-canvas/92">
                EcoStawi’s technology direction is focused on making
                environmental and agricultural work more traceable, easier to
                manage and better informed. Our developing approach brings
                together geospatial information, field records, monitoring
                workflows and clear reporting.
              </p>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. Approach Flow Diagram — White */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader title="How the approach fits together" divider />

          <ScrollReveal>
            <div
              role="list"
              aria-label="Digital intelligence flow from field records to clear reporting"
              className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-0"
            >
              {APPROACH_FLOW.map((node, index) => (
                <div key={node.step} className="contents">
                  <div
                    role="listitem"
                    className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-hairline bg-canvas p-7"
                  >
                    <span
                      className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-700"
                      aria-hidden="true"
                    >
                      {node.step}
                    </span>
                    <p className="type-h3 text-forest-900">{node.label}</p>
                  </div>

                  {index < APPROACH_FLOW.length - 1 && (
                    <div
                      className="flex items-center justify-center py-1 text-forest-700 lg:px-2 lg:py-0"
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-5 w-5 lg:hidden" />
                      <div className="hidden items-center lg:flex">
                        <span className="h-px w-4 bg-border-strong" />
                        <ArrowRight className="-ml-1 h-4 w-4 text-forest-700" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Seven Modular Capabilities — Deep green Asymmetric Hairline List */}
      <section className="eco-section-lg bg-forest-900 text-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[108px]">
                <SectionHeader title="Modules" tone="dark" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-b border-canvas/25">
                {TECHNOLOGY_MODULES.map((mod, index) => (
                  <ScrollReveal key={mod.number} delay={index * 0.04}>
                    <div className="grid grid-cols-1 gap-2 border-t border-canvas/25 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7">
                      <span
                        className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-100 sm:col-span-2"
                        aria-hidden="true"
                      >
                        {mod.number}
                      </span>
                      <h2 className="type-h3 text-canvas sm:col-span-10">
                        {mod.title}
                      </h2>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Phased Development Statement — Off-white */}
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-start-2 lg:col-span-9">
                <p className="max-w-[54ch] font-serif text-[1.375rem] font-normal leading-[1.48] text-forest-950 sm:text-[1.625rem] lg:text-[1.85rem]">
                  EcoStawi is developing its digital intelligence capability in
                  phases. The tools used on each assignment will be selected
                  according to project needs, data quality, user capacity and
                  budget.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Closing CTA — Deep pine green */}
      <section className="eco-section-md border-t border-canvas/10 bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[60ch] flex-col gap-2">
              <h2 className="type-h2 text-canvas">
                Digital intelligence grounded in field realities.
              </h2>
            </div>
            <div className="lg:shrink-0">
              <Button
                variant="on-dark"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() =>
                  onNavigate('contact', {
                    serviceArea: 'digital-intelligence',
                    enquiryIntent: PRIMARY_CTAS.requestConsultation,
                  })
                }
              >
                {PRIMARY_CTAS.requestConsultation}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
