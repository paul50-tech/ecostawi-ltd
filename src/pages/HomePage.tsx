import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAssetId } from '../data/media';
import { getPathFromRoute, type RouteId } from '../data/navigation';
import { Button, TextLink } from '../components/ui/Button';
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
    imageId: 'climate-tech-digital-intelligence',
  },
  {
    id: 'carbon-nature-finance',
    title: 'Carbon Markets, Climate Finance & Natural Capital',
    imageId: 'carbon-nature-finance',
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
      <section aria-label="Introduction" className="relative w-full">
        <ImageOverlay
          imageSrc={heroMedia.src}
          imageAlt={heroMedia.alt}
          imageWidth={heroMedia.width}
          imageHeight={heroMedia.height}
          scrim="hero"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[max(560px,calc(100svh-68px))] max-h-[960px]"
          imageClassName={`${heroMedia.objectPositionClass} animate-hero-zoom`}
        >
          <div className="eco-container flex flex-1 flex-col justify-end pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
            <div className="flex max-w-[1160px] flex-col gap-5 sm:gap-6">
              <h1 className="type-hero-display animate-hero-rise text-canvas">
                <span className="block text-balance">
                  Practical Environmental Solutions.
                </span>{' '}
                <span className="block text-balance">
                  Intelligent Climate Action.
                </span>
              </h1>
              <p className="type-lead animate-hero-rise-delay-1 max-w-[65ch] text-canvas/92 [text-shadow:0_1px_18px_rgba(6,41,18,0.45)]">
                EcoStawi Ltd combines environmental expertise, climate-smart
                agriculture, digital intelligence and community partnerships to
                help institutions and communities deliver measurable outcomes for
                nature and livelihoods.
              </p>
              <div className="animate-hero-rise-delay-2 flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-3">
                <Button
                  variant="hero-primary"
                  size="xl"
                  className="w-full sm:w-auto"
                  trailingIcon={
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  }
                  onClick={() => onNavigate('contact')}
                >
                  Discuss a Project
                </Button>
                <Button
                  variant="hero-secondary"
                  size="xl"
                  className="w-full sm:w-auto"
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
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-start-2 lg:col-span-9">
                <p className="max-w-[56ch] font-serif text-[1.375rem] font-normal leading-[1.45] tracking-[-0.012em] text-forest-950 sm:text-[1.625rem] lg:text-[1.95rem]">
                  Nature, climate and livelihoods are connected. EcoStawi works
                  across that connection, helping clients assess environmental
                  challenges, design practical interventions, implement programmes
                  and track progress using reliable field information and
                  appropriate technology.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Banner 1 */}
      <div className="bg-forest-950">
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] sm:max-h-[580px]">
          <img
            src={bannerOneMedia.src}
            alt={bannerOneMedia.alt}
            width={bannerOneMedia.width}
            height={bannerOneMedia.height}
            sizes="100vw"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${bannerOneMedia.objectPositionClass}`}
          />
        </div>
      </div>

      {/* 3. What We Do */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container flex flex-col gap-14 lg:gap-16">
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

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICE_PILLAR_CARDS.map((pillar, index) => {
              const media = MEDIA_ASSETS[pillar.imageId];
              return (
                <ScrollReveal key={pillar.id} delay={index * 0.04} className="h-full">
                  <a
                    href={getPathFromRoute(pillar.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pillar.id);
                    }}
                    className="group eco-card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border-hairline bg-canvas hover:border-border-strong"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900">
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${media.objectPositionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                      <h3 className="type-h3 text-ink-900 transition-colors duration-150 group-hover:text-forest-900">
                        {pillar.title}
                      </h3>
                      <div className="border-t border-border-hairline pt-4">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 transition-colors duration-150 group-hover:text-earth-700">
                          <span>Explore Our Services</span>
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

          {/* Seventh Connected Area: Image Left / Text Right */}
          <ScrollReveal>
            <a
              href={getPathFromRoute('what-we-do')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('what-we-do');
              }}
              className="group eco-card-hover grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-border-hairline bg-canvas hover:border-border-strong lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <img
                  src={resilienceMedia.src}
                  alt={resilienceMedia.alt}
                  width={resilienceMedia.width}
                  height={resilienceMedia.height}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${resilienceMedia.objectPositionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                />
              </div>
              <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:col-span-6 lg:p-12 xl:p-14">
                <h3 className="type-h2 max-w-[18ch] text-ink-900 transition-colors duration-150 group-hover:text-forest-900">
                  Climate resilience integrated across our work
                </h3>
                <div className="border-t border-border-hairline pt-5">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 transition-colors duration-150 group-hover:text-earth-700">
                    <span>Explore Our Services</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. How We Work — Deep Green Contrast Band */}
      <section className="eco-section-lg bg-forest-900 text-canvas">
        <div className="eco-container flex flex-col gap-14">
          <SectionHeader title="How we work" tone="dark" divider />

          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_WE_WORK_STEPS.map((step, index) => (
              <ScrollReveal key={step.stepNumber} delay={index * 0.04}>
                <div className="flex h-full flex-col justify-between gap-5 border-t border-canvas/25 pt-6">
                  <div className="flex flex-col gap-3">
                    <span
                      className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-100"
                      aria-hidden="true"
                    >
                      {step.stepNumber}
                    </span>
                    <h3 className="type-h3 text-canvas">{step.title}</h3>
                  </div>
                  <p className="type-body max-w-[36ch] text-canvas/85">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Banner 2 */}
      <div className="bg-forest-950">
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] sm:max-h-[580px]">
          <img
            src={bannerTwoMedia.src}
            alt={bannerTwoMedia.alt}
            width={bannerTwoMedia.width}
            height={bannerTwoMedia.height}
            sizes="100vw"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${bannerTwoMedia.objectPositionClass}`}
          />
        </div>
      </div>

      {/* 5. Why EcoStawi — Asymmetric 12-Col Open Hairline List */}
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[108px]">
                <SectionHeader title="Why EcoStawi" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-b border-border-strong/70">
                {WHY_ECOSTAWI_VALUES.map((item, index) => (
                  <ScrollReveal key={item.title} delay={index * 0.04}>
                    <div className="grid grid-cols-1 gap-2.5 border-t border-border-strong/70 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8">
                      <h3 className="type-h3 text-forest-900 sm:col-span-4">
                        {item.title}
                      </h3>
                      <p className="type-body max-w-[58ch] text-ink-700 sm:col-span-8">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Who We Work With — Reversed Surface Hairline Interactive Rows */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[108px]">
                <SectionHeader title="Who we work with" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-b border-border-strong/70">
                {STAKEHOLDER_GROUPS.map((group, index) => (
                  <ScrollReveal key={group.title} delay={index * 0.04}>
                    <div className="group flex flex-col gap-2 border-t border-border-strong/70 py-6 transition-colors duration-150 hover:bg-canvas sm:-mx-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:rounded-lg sm:px-4 sm:py-7">
                      <h3 className="type-h3 text-ink-900 transition-colors duration-150 group-hover:text-forest-900">
                        {group.title}
                      </h3>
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
                  </ScrollReveal>
                ))}
              </div>
            </div>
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
          scrim="hero"
          rounded={false}
          noPadding
          minHeightClass="min-h-[460px] md:min-h-[540px]"
          imageClassName={closingMedia.objectPositionClass}
        >
          <div className="eco-container flex flex-1 flex-col items-start justify-end py-16 sm:py-20 lg:justify-center lg:py-24">
            <div className="flex max-w-[65ch] flex-col gap-5">
              <h2 className="type-h1 text-canvas">
                Have an environmental, climate or sustainable agriculture
                challenge?
              </h2>
              <p className="type-lead text-canvas/90">
                Let’s explore a practical way forward.
              </p>
              <div className="pt-3">
                <Button
                  variant="hero-primary"
                  size="xl"
                  className="w-full sm:w-auto"
                  trailingIcon={
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  }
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
