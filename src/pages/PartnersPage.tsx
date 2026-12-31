import { useState, type FormEvent } from 'react';
import {
  Briefcase,
  Compass,
  Cpu,
  FlaskConical,
  Globe,
  Landmark,
  Sprout,
  type LucideIcon,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import {
  FormField,
  FormStatusBanner,
  SelectInput,
  TextArea,
  TextInput,
} from '../components/ui/FormControls';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import type { ContactPrefill } from './HomePage';

export interface PartnersPageProps {
  onNavigate: (route: RouteId, prefill?: ContactPrefill) => void;
}

interface PartnershipAreaItem {
  id: string;
  title: string;
  icon: LucideIcon;
}

const PARTNERSHIP_AREAS: PartnershipAreaItem[] = [
  {
    id: 'project-implementation',
    title: 'Project implementation',
    icon: Briefcase,
  },
  {
    id: 'technical-expertise',
    title: 'Technical expertise',
    icon: Compass,
  },
  {
    id: 'research-and-innovation',
    title: 'Research and innovation',
    icon: FlaskConical,
  },
  {
    id: 'digital-systems',
    title: 'Digital systems',
    icon: Cpu,
  },
  {
    id: 'finance-and-investment',
    title: 'Finance and investment',
    icon: Landmark,
  },
  {
    id: 'market-access',
    title: 'Market access',
    icon: Globe,
  },
  {
    id: 'community-enterprise',
    title: 'Community enterprise',
    icon: Sprout,
  },
];

const PARTNER_TYPES = [
  'Public institutions',
  'Businesses',
  'Development organisations',
  'Universities',
  'Research institutions',
  'Technical experts',
  'Technology providers',
  'Farmer organisations',
  'Community enterprises',
] as const;

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkjbpaad';

export function PartnersPage({ onNavigate }: PartnersPageProps) {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [partnershipType, setPartnershipType] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollToPartnerForm = () => {
    const formSection = document.getElementById('partner-enquiry');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent bot trap (honeypot populated)
    if (honeypot.trim() !== '') {
      setSubmitError(false);
      setSubmitted(true);
      return;
    }

    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!organisation.trim()) {
      nextErrors.organisation = 'Please enter your organisation name.';
    }
    if (!partnershipType) {
      nextErrors.partnershipType = 'Please select a partnership type.';
    }
    if (message.trim().length < 15) {
      nextErrors.message =
        'Please include a short note on your proposed collaboration (at least 15 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      setSubmitError(false);
      return;
    }

    const selectedAreaLabel =
      PARTNERSHIP_AREAS.find((a) => a.id === partnershipType)?.title ??
      partnershipType;

    setIsSubmitting(true);
    setSubmitError(false);
    setSubmitted(false);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'Partner enquiry',
          name: name.trim(),
          organisation: organisation.trim(),
          partnershipType: selectedAreaLabel,
          message: message.trim(),
          _gotcha: honeypot,
          _subject: `EcoStawi Partner Enquiry — ${organisation.trim()}`,
        }),
      });

      if (!response.ok) {
        setSubmitError(true);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setOrganisation('');
    setPartnershipType('');
    setMessage('');
    setHoneypot('');
    setErrors({});
    setSubmitError(false);
    setSubmitted(false);
  };

  const headerMedia = MEDIA_ASSETS.DJI_0188;

  return (
    <div>
      {/* 1. Header Image, Editorial Intro & Primary CTAs */}
      <section aria-label="Partnerships">
        <ImageOverlay
          imageSrc={headerMedia.src}
          imageAlt={headerMedia.alt}
          imageWidth={headerMedia.width}
          imageHeight={headerMedia.height}
          scrim="hero"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[460px] md:min-h-[560px]"
          imageClassName={headerMedia.objectPositionClass}
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-14 sm:py-20 lg:py-24">
            <div className="flex max-w-[65ch] flex-col gap-6">
              <h1 className="type-display text-canvas">
                Better outcomes through the right partnerships.
              </h1>
              <p className="type-lead text-canvas/92">
                EcoStawi works with clients and specialist partners to bring the
                right expertise, technology and local knowledge to each
                assignment. We welcome collaboration with public institutions,
                businesses, development organisations, universities, research
                institutions, technical experts, technology providers, farmer
                organisations and community enterprises.
              </p>
              <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Button
                  variant="hero-primary"
                  size="xl"
                  className="w-full sm:w-auto"
                  onClick={scrollToPartnerForm}
                >
                  {PRIMARY_CTAS.partnerWithUs}
                </Button>
                <Button
                  variant="hero-secondary"
                  size="xl"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    onNavigate('contact', {
                      enquiryIntent: PRIMARY_CTAS.requestConsultation,
                    })
                  }
                >
                  {PRIMARY_CTAS.requestConsultation}
                </Button>
              </div>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. Seven Partnership Areas — White Asymmetric Hairline Grid */}
      <section className="eco-section-lg bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[108px]">
                <SectionHeader title="Partnership areas" />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {PARTNERSHIP_AREAS.map((area, index) => {
                  const Icon = area.icon;
                  return (
                    <ScrollReveal key={area.id} delay={index * 0.04}>
                      <div className="flex items-center gap-4 border-t border-border-strong/70 py-6 sm:py-7">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-hairline bg-canvas text-forest-900"
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5 stroke-[1.75]" />
                        </div>
                        <h2 className="type-h3 text-ink-900">{area.title}</h2>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who We Work With List — Deep green 3x3 Balanced Grid */}
      <section className="eco-section-lg bg-forest-900 text-canvas">
        <div className="eco-container flex flex-col gap-12">
          <SectionHeader title="Who we work with" tone="dark" divider />

          <ScrollReveal>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {PARTNER_TYPES.map((partnerType, index) => (
                <li
                  key={partnerType}
                  className="flex items-baseline gap-4 border-t border-canvas/25 py-6"
                >
                  <span
                    className="font-sans text-xs font-semibold tracking-[0.06em] tabular-nums text-earth-100"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="type-h4 text-canvas">{partnerType}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Short Partner Enquiry Form — Off-white */}
      <section id="partner-enquiry" className="eco-section-lg bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <SectionHeader
                title={PRIMARY_CTAS.partnerWithUs}
                lead="EcoStawi works with clients and specialist partners to bring the right expertise, technology and local knowledge to each assignment."
              />
              <div className="border-t border-border-hairline pt-6">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() =>
                    onNavigate('contact', {
                      enquiryIntent: PRIMARY_CTAS.requestConsultation,
                    })
                  }
                >
                  {PRIMARY_CTAS.requestConsultation}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card tone="surface" className="rounded-2xl p-6 shadow-[0_20px_52px_-28px_rgba(6,41,18,0.18)] sm:p-10">
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  {submitted && (
                    <FormStatusBanner
                      status="success"
                      title="Partnership enquiry received"
                      message="Thank you. Your partnership details have been recorded."
                    />
                  )}

                  {submitError && !submitted && (
                    <FormStatusBanner
                      status="error"
                      title="Unable to send your enquiry"
                      message={
                        <>
                          Something went wrong while sending your message. Your
                          details have been kept below — please check your
                          connection and try again, or call{' '}
                          <a
                            href="tel:+254187449426"
                            className="font-semibold text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                          >
                            +254 187 449426
                          </a>
                          .
                        </>
                      }
                    />
                  )}

                  {Object.keys(errors).length > 0 && !submitted && (
                    <FormStatusBanner
                      status="error"
                      title="Please review the highlighted fields"
                      message="Required fields show inline guidance below."
                    />
                  )}

                  {/* Honeypot anti-spam trap */}
                  <div
                    className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
                    aria-hidden="true"
                  >
                    <label htmlFor="partner-gotcha-field">
                      Leave this field empty
                    </label>
                    <input
                      id="partner-gotcha-field"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      id="partner-name"
                      label="Name"
                      required
                      error={errors.name}
                    >
                      <TextInput
                        id="partner-name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        hasError={Boolean(errors.name)}
                      />
                    </FormField>

                    <FormField
                      id="partner-org"
                      label="Organisation"
                      required
                      error={errors.organisation}
                    >
                      <TextInput
                        id="partner-org"
                        type="text"
                        placeholder="Institution, company, or group"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        hasError={Boolean(errors.organisation)}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="partner-type"
                    label="Partnership type"
                    required
                    error={errors.partnershipType}
                  >
                    <SelectInput
                      id="partner-type"
                      value={partnershipType}
                      onChange={(e) => setPartnershipType(e.target.value)}
                      hasError={Boolean(errors.partnershipType)}
                    >
                      <option value="">Select partnership area</option>
                      {PARTNERSHIP_AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.title}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>

                  <FormField
                    id="partner-message"
                    label="Message"
                    required
                    error={errors.message}
                  >
                    <TextArea
                      id="partner-message"
                      rows={4}
                      placeholder="Outline your area of collaboration or expertise"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      hasError={Boolean(errors.message)}
                    />
                  </FormField>

                  <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : PRIMARY_CTAS.partnerWithUs}
                    </Button>
                    {submitted && (
                      <Button
                        type="button"
                        variant="secondary"
                        size="md"
                        className="w-full sm:w-auto"
                        onClick={handleReset}
                      >
                        Submit Another Enquiry
                      </Button>
                    )}
                  </div>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
