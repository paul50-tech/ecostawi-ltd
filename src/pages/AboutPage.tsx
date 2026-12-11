import { MEDIA_ASSETS } from '../data/media';
import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';

export interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

const PROCESS_STEPS = [
  {
    stepNumber: '01',
    text: 'We begin by understanding the site, client objectives and people affected.',
  },
  {
    stepNumber: '02',
    text: 'Develop a fit-for-purpose scope.',
  },
  {
    stepNumber: '03',
    text: 'Mobilise the required expertise.',
  },
  {
    stepNumber: '04',
    text: 'Implement with documented quality controls.',
  },
  {
    stepNumber: '05',
    text: 'Monitor agreed indicators.',
  },
] as const;

const EXPECTATIONS_LIST = [
  {
    number: '01',
    text: 'A clearly defined scope, deliverables, timeline and responsibilities from the start.',
  },
  {
    number: '02',
    text: 'Solutions designed for your site, not one-size-fits-all interventions.',
  },
  {
    number: '03',
    text: 'The right professional and technical expertise for the work we undertake.',
  },
  {
    number: '04',
    text: 'Transparent records of activities, outputs, issues and corrective actions.',
  },
  {
    number: '05',
    text: 'Community engagement and environmental safeguards that match the level of project risk.',
  },
  {
    number: '06',
    text: 'Reporting that clearly separates measured results from estimates, projections and targets.',
  },
] as const;

const VALUES_LIST = [
  {
    number: '01',
    label: 'Integrity',
    description:
      'We communicate honestly, respect evidence and do not overstate outcomes or capabilities.',
  },
  {
    number: '02',
    label: 'Scientific and technical rigour',
    description:
      'We use appropriate methods, qualified expertise, site-specific design and quality checks.',
  },
  {
    number: '03',
    label: 'Accountability',
    description:
      'We define deliverables, document decisions, maintain records and report progress clearly.',
  },
  {
    number: '04',
    label: 'Community partnership',
    description:
      'We involve affected people, respect local knowledge and design fair participation mechanisms.',
  },
  {
    number: '05',
    label: 'Innovation with purpose',
    description:
      'We adopt technology where it solves a real operational or information problem.',
  },
  {
    number: '06',
    label: 'Environmental responsibility',
    description:
      'We seek to avoid harm, protect biodiversity and consider long-term ecosystem function.',
  },
  {
    number: '07',
    label: 'Commercial discipline',
    description:
      'We price realistically, manage risks and pursue financially sustainable delivery.',
  },
] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  const introImage = MEDIA_ASSETS.DJI_0191;

  return (
    <div>
      {/* 1. Who we are (existing header image + intro) */}
      <section aria-label="Who we are">
        <ImageOverlay
          imageSrc={introImage.src}
          imageAlt={introImage.alt}
          imageWidth={introImage.width}
          imageHeight={introImage.height}
          scrim="left"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[440px] md:min-h-[520px]"
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-12 sm:py-16 lg:py-20">
            <div className="flex max-w-3xl flex-col gap-5">
              <h1 className="type-display text-canvas">Who we are</h1>
              <p className="type-lead text-canvas/95">
                EcoStawi Ltd is a Kenya-based environmental, climate and
                technology enterprise. We work with institutions, businesses,
                landowners and communities to develop and deliver practical
                solutions across ecosystem restoration, climate-smart
                agriculture, environmental intelligence, biodiversity, climate
                finance support and green enterprise.
              </p>
              <p className="type-body text-canvas/85">
                We believe environmental progress is strongest when it is
                grounded in sound technical practice, local participation, clear
                accountability and long-term economic value. Our work combines
                field delivery with digital tools and evidence-based monitoring.
              </p>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. The meaning of our name */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-4 lg:col-span-5">
                <h2 className="type-h2 text-ink-900">
                  The meaning of our name
                </h2>
                <p
                  className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl"
                  aria-hidden="true"
                >
                  <span className="text-forest-900">Eco</span>
                  <span className="text-leaf-600">Stawi</span>
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="type-lead text-ink-900">
                  The name EcoStawi brings together two ideas. &ldquo;
                  <span className="font-semibold text-forest-900">Eco</span>
                  &rdquo; reflects ecology and the economic systems that depend
                  on healthy natural resources. &ldquo;
                  <span className="font-semibold text-leaf-600">Stawi</span>
                  &rdquo; is a Swahili word associated with thriving,
                  flourishing and prospering. Together, EcoStawi expresses our
                  belief that environmental integrity and human wellbeing should
                  advance together.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Vision and mission */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              <Card
                tone="forest"
                className="flex flex-col justify-between gap-6 p-8 sm:p-10"
              >
                <p className="type-kicker text-amber-100">Our vision</p>
                <p className="font-serif text-2xl font-normal leading-[1.35] text-canvas sm:text-3xl">
                  A future in which healthy ecosystems, resilient livelihoods and
                  responsible innovation reinforce one another across Africa.
                </p>
              </Card>

              <Card
                tone="muted"
                className="flex flex-col justify-between gap-6 p-8 sm:p-10"
              >
                <p className="type-kicker text-terracotta-700">Our mission</p>
                <p className="font-serif text-xl font-normal leading-[1.42] text-ink-900 sm:text-2xl">
                  To design and deliver practical, evidence-led environmental and
                  climate solutions by combining ecological knowledge,
                  climate-smart agriculture, digital intelligence, technical
                  expertise and inclusive community enterprise.
                </p>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Our purpose */}
      <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
        <div className="eco-container flex flex-col gap-8">
          <SectionHeader title="Our purpose" divider />
          <ScrollReveal>
            <p className="max-w-3xl font-serif text-xl font-normal leading-[1.5] text-ink-900 sm:text-2xl">
              We exist to help clients and communities respond to environmental
              challenges with solutions that can be implemented, monitored and
              improved. We seek to make environmental action more practical,
              transparent and connected to long-term local value.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. How we work */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="How we work" divider />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, index) => (
              <ScrollReveal key={step.stepNumber} delay={index * 0.04}>
                <Card
                  tone="surface"
                  className="flex h-full flex-col justify-between gap-5 p-6"
                >
                  <span
                    className="font-serif text-2xl font-medium tabular-nums text-terracotta-700"
                    aria-hidden="true"
                  >
                    {step.stepNumber}
                  </span>
                  <p className="type-body font-medium text-ink-900">
                    {step.text}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <Card tone="surface" className="p-6 sm:p-8">
              <p className="type-lead text-ink-900">
                Where specialist or regulated services are required, we work with
                appropriately qualified professionals.
              </p>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Our service model */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-8">
          <SectionHeader title="Our service model" divider />
          <ScrollReveal>
            <p className="max-w-3xl type-lead text-ink-900">
              EcoStawi connects the full project journey, from understanding a
              site and designing an intervention, through mobilisation and
              implementation, to monitoring, learning and reporting. Depending on
              what a project needs, we deliver directly, lead multidisciplinary
              teams, or work with qualified specialist partners.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. What you can expect from us */}
      <section className="eco-section-md border-b border-border-hairline bg-surface-muted">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="What you can expect from us" divider />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPECTATIONS_LIST.map((item, index) => (
              <ScrollReveal key={item.number} delay={index * 0.04}>
                <Card
                  tone="surface"
                  className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7"
                >
                  <span
                    className="font-mono text-xs font-medium tabular-nums text-terracotta-700"
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <p className="type-body font-medium text-ink-900">
                    {item.text}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Where we work */}
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container flex flex-col gap-8">
          <SectionHeader title="Where we work" divider />
          <ScrollReveal>
            <p className="max-w-3xl font-serif text-xl font-normal leading-[1.5] text-ink-900 sm:text-2xl">
              EcoStawi is headquartered in Kenya and works with clients and
              partners across Africa and around the world. In every country, we
              work with local partners and review national regulations, so that
              our work fits the people and place it serves.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. Our values */}
      <section className="eco-section-md border-b border-border-hairline bg-surface">
        <div className="eco-container flex flex-col gap-10">
          <SectionHeader title="Our values" divider />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {VALUES_LIST.map((value, index) => {
              const colSpan = index < 4 ? 'lg:col-span-3' : 'lg:col-span-4';
              return (
                <ScrollReveal
                  key={value.number}
                  delay={index * 0.04}
                  className={colSpan}
                >
                  <Card
                    tone="muted"
                    className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7"
                  >
                    <div className="flex flex-col gap-3">
                      <span
                        className="font-mono text-xs font-medium tabular-nums text-ink-500"
                        aria-hidden="true"
                      >
                        {value.number}
                      </span>
                      <h3 className="type-h3 font-semibold text-forest-900">
                        {value.label}
                      </h3>
                    </div>
                    <p className="type-body text-ink-700">{value.description}</p>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Closing call to action */}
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
                onClick={() => onNavigate('what-we-do')}
              >
                {PRIMARY_CTAS.exploreServices}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
