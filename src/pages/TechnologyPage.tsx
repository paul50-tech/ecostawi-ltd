import { ArrowDown, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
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
          scrim="left"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[400px] md:min-h-[460px]"
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-12 sm:py-16 lg:py-20">
            <div className="flex max-w-3xl flex-col gap-6">
              <h1 className="type-display text-canvas">
                Digital intelligence grounded in field realities.
              </h1>
              <p className="type-lead text-canvas/90">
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

      {/* 2. Approach Flow Diagram */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="How the approach fits together" divider />

          <ScrollReveal>
            <div
              role="list"
              aria-label="Digital intelligence flow from field records to clear reporting"
              className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]"
            >
              {APPROACH_FLOW.map((node, index) => (
                <div key={node.step} className="contents">
                  <div
                    role="listitem"
                    className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border-hairline bg-canvas p-6"
                  >
                    <span
                      className="font-mono text-xs font-medium tabular-nums text-terracotta-700"
                      aria-hidden="true"
                    >
                      {node.step}
                    </span>
                    <p className="type-h3 text-forest-900">{node.label}</p>
                  </div>

                  {index < APPROACH_FLOW.length - 1 && (
                    <div
                      className="flex items-center justify-center py-1 text-forest-700 lg:px-1 lg:py-0"
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-5 w-5 lg:hidden" />
                      <ArrowRight className="hidden h-5 w-5 lg:block" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Seven Modular Capability Cards */}
      <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="Modules" divider />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {TECHNOLOGY_MODULES.map((mod, index) => {
              const colSpan = index < 4 ? 'lg:col-span-3' : 'lg:col-span-4';
              return (
                <ScrollReveal
                  key={mod.number}
                  delay={index * 0.04}
                  className={colSpan}
                >
                  <Card
                    tone="surface"
                    className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7"
                  >
                    <span
                      className="font-mono text-xs font-medium tabular-nums text-ink-500"
                      aria-hidden="true"
                    >
                      {mod.number}
                    </span>
                    <h2 className="type-h3 text-ink-900">{mod.title}</h2>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Phased Development Statement */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <ScrollReveal>
            <Card tone="surface" className="p-8 sm:p-10">
              <div className="max-w-3xl">
                <p className="font-serif text-xl font-normal leading-[1.5] text-ink-900 sm:text-2xl">
                  EcoStawi is developing its digital intelligence capability in
                  phases. The tools used on each assignment will be selected
                  according to project needs, data quality, user capacity and
                  budget.
                </p>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <section className="eco-section-md bg-forest-950 text-canvas">
        <div className="eco-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-2">
              <h2 className="type-h2 text-canvas">
                Digital intelligence grounded in field realities.
              </h2>
            </div>
            <div className="shrink-0">
              <Button
                variant="on-dark"
                size="lg"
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
