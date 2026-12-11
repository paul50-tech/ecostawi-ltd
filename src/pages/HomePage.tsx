import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAssetId } from '../data/media';
import { getPathFromRoute, type RouteId } from '../data/navigation';
import { Button, TextLink } from '../components/ui/Button';
import { Card, StepCard } from '../components/ui/Card';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';

export interface ContactPrefill {
  audience?: string;
  enquiryIntent?: string;
  serviceArea?: RouteId;
}

export interface HomePageProps {
  onNavigate: (route: RouteId, prefill?: ContactPrefill) => void;
}

interface ServicePillarCard {
  id: RouteId;
  title: string;
  imageId: MediaAssetId;
}

const SERVICE_PILLAR_CARDS: ServicePillarCard[] = [
  {
    id: 'restoration',
    title: 'Nature Restoration & Environmental Conservation',
    imageId: 'DJI_0521',
  },
  {
    id: 'climate-smart-agriculture',
    title: 'Climate-Smart Agriculture',
    imageId: 'Mpozi-2',
  },
  {
    id: 'digital-intelligence',
    title: 'Climate Technology & Digital Intelligence',
    imageId: 'DJI_0333',
  },
  {
    id: 'carbon-nature-finance',
    title: 'Carbon Markets, Climate Finance & Natural Capital',
    imageId: 'DJI_0526',
  },
  {
    id: 'biodiversity',
    title: 'Biodiversity & Ecosystem Intelligence',
    imageId: 'DJI_0219',
  },
  {
    id: 'community-enterprise',
    title: 'Community Development & Green Enterprise',
    imageId: 'DJI_0188',
  },
];

const HOW_WE_WORK_STEPS = [
  {
    stepNumber: '01',
    title: 'Understand',
    description: 'Understand the challenge.',
  },
  {
    stepNumber: '02',
    title: 'Assess',
    description: 'Assess the site and stakeholders.',
  },
  {
    stepNumber: '03',
    title: 'Design',
    description: 'Design the intervention.',
  },
  {
    stepNumber: '04',
    title: 'Mobilise',
    description: 'Mobilise the right people and partners.',
  },
  {
    stepNumber: '05',
    title: 'Implement',
    description: 'Implement with quality controls.',
  },
  {
    stepNumber: '06',
    title: 'Monitor',
    description: 'Monitor results and improve.',
  },
] as const;

const WHY_ECOSTAWI_VALUES = [
  {
    title: 'Field-informed',
    description: 'We connect plans and analysis to practical implementation.',
  },
  {
    title: 'Evidence-led',
    description: 'We value accurate records, clear indicators and transparent reporting.',
  },
  {
    title: 'Integrated',
    description:
      'We bring environmental, agricultural, digital and community perspectives together.',
  },
  {
    title: 'Collaborative',
    description: 'We work with qualified specialists and local partners where required.',
  },
  {
    title: 'Practical',
    description:
      'We focus on solutions that fit the site, client, budget and operating context.',
  },
] as const;

interface StakeholderCardItem {
  title: string;
  actionLabel: string;
  audienceValue: string;
}

const STAKEHOLDER_GROUPS: StakeholderCardItem[] = [
  {
    title: 'Government and institutions',
    actionLabel: 'Request a meeting',
    audienceValue: 'government',
  },
  {
    title: 'Corporates and financial institutions',
    actionLabel: 'Request a technical discussion',
    audienceValue: 'corporate',
  },
  {
    title: 'Development organisations and NGOs',
    actionLabel: 'Discuss a partnership',
    audienceValue: 'ngo',
  },
  {
    title: 'Farmers and cooperatives',
    actionLabel: 'Enquire about an assessment',
    audienceValue: 'cooperative',
  },
  {
    title: 'Technology and research partners',
    actionLabel: 'Propose a collaboration',
    audienceValue: 'technology',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const heroMedia = MEDIA_ASSETS.DJI_0099;
  const bannerOneMedia = MEDIA_ASSETS['DJI_0151-3'];
  const bannerTwoMedia = MEDIA_ASSETS['DJI_0150-2'];
  const resilienceMedia = MEDIA_ASSETS['Mpozi-1'];
  const closingMedia = MEDIA_ASSETS.DJI_0226;

  return (
    <div>
      {/* 1. Full-Screen Hero */}
      <section aria-label="Introduction" className="relative">
        <ImageOverlay
          imageSrc={heroMedia.src}
          imageAlt={heroMedia.alt}
          imageWidth={heroMedia.width}
          imageHeight={heroMedia.height}
          scrim="left"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[calc(100svh-68px)]"
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-12 sm:py-16 lg:py-20">
            <div className="flex max-w-3xl flex-col gap-6">
              <h1 className="type-display text-canvas">
                Practical Environmental Solutions. Intelligent Climate Action.
              </h1>
              <p className="type-lead max-w-2xl text-canvas/90">
                EcoStawi Ltd combines environmental expertise, climate-smart
                agriculture, digital intelligence and community partnerships to
                help institutions and communities deliver measurable outcomes for
                nature and livelihoods.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="on-dark"
                  size="lg"
                  onClick={() => onNavigate('contact')}
                >
                  Discuss a Project
                </Button>
                <Button
                  variant="on-dark-secondary"
                  size="lg"
                  onClick={() => onNavigate('what-we-do')}
                >
                  Explore Our Services
                </Button>
              </div>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. Introductory Section */}
      <section className="eco-section-lg border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <ScrollReveal>
            <div className="max-w-4xl">
              <p className="font-serif text-2xl font-normal leading-[1.45] tracking-[-0.01em] text-forest-950 sm:text-3xl lg:text-[2.125rem]">
                Nature, climate and livelihoods are connected. EcoStawi works
                across that connection, helping clients assess environmental
                challenges, design practical interventions, implement programmes
                and track progress using reliable field information and
                appropriate technology.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Banner 1 */}
      <div className="border-b border-border-hairline bg-forest-950">
        <div className="relative h-[240px] w-full overflow-hidden sm:h-[340px] lg:h-[420px]">
          <img
            src={bannerOneMedia.src}
            alt={bannerOneMedia.alt}
            width={bannerOneMedia.width}
            height={bannerOneMedia.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* 3. What We Do */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader
            title="What we do"
            lead="We focus on seven connected areas: Nature Restoration & Environmental Conservation; Climate-Smart Agriculture; Climate Technology & Digital Intelligence; Carbon Markets, Climate Finance & Natural Capital; Biodiversity & Ecosystem Intelligence; Community Development & Green Enterprise; and climate resilience integrated across our work."
            action={
              <TextLink
                href={getPathFromRoute('what-we-do')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('what-we-do');
                }}
              >
                Explore Our Services
              </TextLink>
            }
            divider
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLAR_CARDS.map((pillar, index) => {
              const media = MEDIA_ASSETS[pillar.imageId];
              return (
                <ScrollReveal key={pillar.id} delay={index * 0.04}>
                  <a
                    href={getPathFromRoute(pillar.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.id);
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
                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <h3 className="type-h3 text-ink-900 group-hover:text-forest-900">
                        {pillar.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 group-hover:text-terracotta-700">
                        <span>Explore Our Services</span>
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

          {/* Seventh Connected Area: Climate Resilience Integrated Across Work */}
          <ScrollReveal>
            <a
              href={getPathFromRoute('what-we-do')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('what-we-do');
              }}
              className="group grid grid-cols-1 overflow-hidden rounded-xl border border-border-hairline bg-canvas transition-colors duration-150 hover:border-border-strong lg:grid-cols-12"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-900 lg:col-span-5 lg:aspect-auto lg:min-h-[260px]">
                <img
                  src={resilienceMedia.src}
                  alt={resilienceMedia.alt}
                  width={resilienceMedia.width}
                  height={resilienceMedia.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <h3 className="type-h2 text-ink-900 group-hover:text-forest-900">
                  Climate resilience integrated across our work
                </h3>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 group-hover:text-terracotta-700">
                  <span>Explore Our Services</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. How We Work */}
      <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader title="How we work" divider />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_WE_WORK_STEPS.map((step, index) => (
              <ScrollReveal key={step.stepNumber} delay={index * 0.04}>
                <StepCard
                  stepNumber={step.stepNumber}
                  title={step.title}
                  description={step.description}
                  tone="surface"
                  className="h-full"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Banner 2 */}
      <div className="border-b border-border-hairline bg-forest-950">
        <div className="relative h-[240px] w-full overflow-hidden sm:h-[340px] lg:h-[420px]">
          <img
            src={bannerTwoMedia.src}
            alt={bannerTwoMedia.alt}
            width={bannerTwoMedia.width}
            height={bannerTwoMedia.height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* 5. Why EcoStawi */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader title="Why EcoStawi" divider />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {WHY_ECOSTAWI_VALUES.map((item, index) => {
              const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <ScrollReveal
                  key={item.title}
                  delay={index * 0.04}
                  className={spanClass}
                >
                  <Card
                    tone="surface"
                    className="flex h-full flex-col justify-between gap-4"
                  >
                    <h3 className="type-h3 text-forest-900">{item.title}</h3>
                    <p className="type-body text-ink-700">{item.description}</p>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Who We Work With */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader title="Who we work with" divider />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {STAKEHOLDER_GROUPS.map((group, index) => {
              const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <ScrollReveal
                  key={group.title}
                  delay={index * 0.04}
                  className={spanClass}
                >
                  <Card
                    tone="muted"
                    interactive
                    className="flex h-full flex-col justify-between gap-6"
                  >
                    <h3 className="type-h3 text-ink-900">{group.title}</h3>
                    <div className="border-t border-border-hairline pt-4">
                      <TextLink
                        href={getPathFromRoute('contact')}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('contact', {
                            audience: group.audienceValue,
                            enquiryIntent: group.actionLabel,
                          });
                        }}
                      >
                        {group.actionLabel}
                      </TextLink>
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Closing CTA on Photo Background */}
      <section aria-label="Start a Conversation">
        <ImageOverlay
          imageSrc={closingMedia.src}
          imageAlt={closingMedia.alt}
          imageWidth={closingMedia.width}
          imageHeight={closingMedia.height}
          scrim="full"
          rounded={false}
          noPadding
          minHeightClass="min-h-[420px] md:min-h-[480px]"
        >
          <div className="eco-container flex flex-1 flex-col items-start justify-center py-14 sm:py-20">
            <div className="flex max-w-2xl flex-col gap-5">
              <h2 className="type-h1 text-canvas">
                Have an environmental, climate or sustainable agriculture
                challenge?
              </h2>
              <p className="type-lead text-canvas/90">
                Let’s explore a practical way forward.
              </p>
              <div className="pt-2">
                <Button
                  variant="on-dark"
                  size="lg"
                  onClick={() => onNavigate('contact')}
                >
                  Start a Conversation
                </Button>
              </div>
            </div>
          </div>
        </ImageOverlay>
      </section>
    </div>
  );
}
