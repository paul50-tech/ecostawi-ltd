import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Inbox, Mail, MapPin, Phone, RefreshCw, ShieldCheck } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { getPathFromRoute, SERVICE_ITEMS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import {
  CheckboxField,
  FormField,
  FormStatusBanner,
  SelectInput,
  TextArea,
  TextInput,
} from '../components/ui/FormControls';
import { ImageOverlay } from '../components/ui/ImageOverlay';
import { SectionHeader } from '../components/ui/SectionHeader';
import type { ContactPrefill } from './HomePage';

export type EnquiryPathId = 'general' | 'proposal' | 'careers-partner';

interface EnquiryPathOption {
  id: EnquiryPathId;
  label: string;
}

const ENQUIRY_PATHS: EnquiryPathOption[] = [
  { id: 'general', label: 'General enquiry' },
  { id: 'proposal', label: 'Request a proposal' },
  { id: 'careers-partner', label: 'Careers / partner enquiry' },
];

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkjbpaad';

export interface ContactPageProps {
  prefill?: ContactPrefill;
  onNavigate: (route: RouteId) => void;
}

function createChallenge() {
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 7) + 1;
  return { a, b, answer: a + b };
}

function resolveInitialPath(prefill?: ContactPrefill): EnquiryPathId {
  if (!prefill) return 'general';
  if (prefill.enquiryIntent) {
    const lower = prefill.enquiryIntent.toLowerCase();
    if (lower.includes('partner') || lower.includes('collaborat')) {
      return 'careers-partner';
    }
    if (
      lower.includes('consultation') ||
      lower.includes('assessment') ||
      lower.includes('technical')
    ) {
      return 'proposal';
    }
  }
  if (prefill.serviceArea) {
    return 'proposal';
  }
  return 'general';
}

export function ContactPage({ prefill, onNavigate }: ContactPageProps) {
  const formLoadedAtRef = useRef<number>(Date.now());

  const [activePath, setActivePath] = useState<EnquiryPathId>(() =>
    resolveInitialPath(prefill),
  );
  const [fullName, setFullName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [areaOfInterest, setAreaOfInterest] = useState(prefill?.serviceArea ?? '');
  const [description, setDescription] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [consent, setConsent] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  // Spam protection states: honeypot + timing + arithmetic check
  const [honeypot, setHoneypot] = useState('');
  const [challenge, setChallenge] = useState(() => createChallenge());
  const [challengeAnswer, setChallengeAnswer] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    pathLabel: string;
  } | null>(null);

  useEffect(() => {
    if (prefill?.serviceArea) {
      setAreaOfInterest(prefill.serviceArea);
    }
    setActivePath(resolveInitialPath(prefill));
  }, [prefill]);

  const isOrganisationOptional = activePath === 'general';

  const selectEnquiryPath = (nextPath: EnquiryPathId) => {
    setActivePath(nextPath);
    setSubmittedSummary(null);
    setSubmitError(false);
    if (nextPath === 'general') {
      setErrors((prev) => {
        if (!prev.organisation) return prev;
        const next = { ...prev };
        delete next.organisation;
        return next;
      });
    }
  };

  const activePathLabel = useMemo(
    () => ENQUIRY_PATHS.find((p) => p.id === activePath)?.label ?? 'General enquiry',
    [activePath],
  );

  const refreshChallenge = () => {
    setChallenge(createChallenge());
    setChallengeAnswer('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent bot trap (honeypot populated)
    if (honeypot.trim() !== '') {
      setSubmitError(false);
      setSubmittedSummary({
        name: fullName.trim() || 'Visitor',
        pathLabel: activePathLabel,
      });
      return;
    }

    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (activePath !== 'general' && !organisation.trim()) {
      nextErrors.organisation = 'Please enter your organisation.';
    }
    if (!role.trim()) {
      nextErrors.role = 'Please enter your role.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!location.trim()) {
      nextErrors.location = 'Please enter your country or county.';
    }
    if (!areaOfInterest) {
      nextErrors.areaOfInterest = 'Please select an area of interest.';
    }
    if (description.trim().length < 20) {
      nextErrors.description =
        'Please provide a brief project description (at least 20 characters).';
    }
    if (!timeline.trim()) {
      nextErrors.timeline = 'Please indicate your expected timeline.';
    }
    if (Date.now() - formLoadedAtRef.current < 1200) {
      nextErrors.spamCheck =
        'Please review your details and complete the verification check.';
    } else if (Number.parseInt(challengeAnswer.trim(), 10) !== challenge.answer) {
      nextErrors.spamCheck = 'Please enter the correct verification total.';
    }
    if (!consent) {
      nextErrors.consent = 'Please confirm consent to be contacted.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedSummary(null);
      setSubmitError(false);
      return;
    }

    const selectedServiceLabel =
      SERVICE_ITEMS.find((s) => s.id === areaOfInterest)?.label ?? areaOfInterest;

    setIsSubmitting(true);
    setSubmitError(false);
    setSubmittedSummary(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: activePathLabel,
          name: fullName.trim(),
          organisation: organisation.trim(),
          role: role.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: location.trim(),
          areaOfInterest: selectedServiceLabel,
          description: description.trim(),
          timeline: timeline.trim(),
          budgetRange: budgetRange.trim(),
          consent: consent ? 'Yes' : 'No',
          marketingOptIn: marketingOptIn ? 'Yes' : 'No',
          _gotcha: honeypot,
          _subject: `EcoStawi Contact: ${activePathLabel} — ${fullName.trim()}`,
        }),
      });

      if (!response.ok) {
        setSubmitError(true);
        return;
      }

      setSubmittedSummary({
        name: fullName.trim(),
        pathLabel: activePathLabel,
      });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    formLoadedAtRef.current = Date.now();
    setFullName('');
    setOrganisation('');
    setRole('');
    setEmail('');
    setPhone('');
    setLocation('');
    setAreaOfInterest('');
    setDescription('');
    setTimeline('');
    setBudgetRange('');
    setConsent(false);
    setMarketingOptIn(false);
    setHoneypot('');
    refreshChallenge();
    setErrors({});
    setSubmitError(false);
    setSubmittedSummary(null);
  };

  const headerMedia = MEDIA_ASSETS['DJI_0150-4'];

  return (
    <div>
      {/* 1. Header Image & Intro */}
      <section aria-label="Contact EcoStawi">
        <ImageOverlay
          imageSrc={headerMedia.src}
          imageAlt={headerMedia.alt}
          imageWidth={headerMedia.width}
          imageHeight={headerMedia.height}
          scrim="hero"
          rounded={false}
          noPadding
          priority
          minHeightClass="min-h-[400px] md:min-h-[480px]"
          imageClassName={headerMedia.objectPositionClass}
        >
          <div className="eco-container flex flex-1 flex-col justify-end py-14 sm:py-20 lg:py-24">
            <div className="flex max-w-[65ch] flex-col gap-5">
              <h1 className="type-display text-canvas">
                Tell us what you are working on.
              </h1>
              <p className="type-lead text-canvas/92">
                Share your environmental, climate, agriculture or community
                development challenge. Our team will review your enquiry and
                identify the most appropriate next step.
              </p>
            </div>
          </div>
        </ImageOverlay>
      </section>

      {/* 2. Contact Details, Three Enquiry Paths & Contact Form — 12-col aligned */}
      <section className="eco-section-lg bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <Card tone="surface" className="rounded-2xl p-6 shadow-[0_14px_38px_-26px_rgba(6,41,18,0.16)] sm:p-8 lg:col-span-4 lg:sticky lg:top-[104px]">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-earth-700"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-ink-500">
                      Email
                    </span>
                    <a
                      href="mailto:info@ecostawi.com"
                      className="inline-flex min-h-[44px] w-fit items-center break-all text-sm font-semibold text-forest-900 underline decoration-forest-900/30 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700 sm:min-h-0 sm:break-normal"
                    >
                      info@ecostawi.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-earth-700"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-ink-500">
                      Phone
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <a
                        href="tel:+254187449426"
                        className="inline-flex min-h-[44px] w-fit items-center text-sm font-semibold tabular-nums text-forest-900 underline decoration-forest-900/30 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700 sm:min-h-0"
                      >
                        +254 187 449426
                      </a>
                      <a
                        href="tel:+254187449427"
                        className="inline-flex min-h-[44px] w-fit items-center text-sm font-semibold tabular-nums text-forest-900 underline decoration-forest-900/30 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700 sm:min-h-0"
                      >
                        +254 187 449427
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Inbox
                    className="mt-0.5 h-5 w-5 shrink-0 text-earth-700"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-ink-500">
                      Postal address
                    </span>
                    <span className="text-sm font-semibold text-ink-900">
                      P.O.Box 6092 - 00100, Nairobi
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-earth-700"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-ink-500">
                      Office location
                    </span>
                    <a
                      href="https://maps.app.goo.gl/hVnXDX292Wv9PRnf7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm font-semibold leading-snug text-forest-900 underline decoration-forest-900/30 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700 sm:min-h-0"
                    >
                      Railways Court, Utawala, Nairobi. Next to Muungano Police Station.
                    </a>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex flex-col gap-6 lg:col-span-8">
            <div
              role="tablist"
              aria-label="Enquiry type"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3"
            >
              {ENQUIRY_PATHS.map((pathOption, index) => {
                const isSelected = activePath === pathOption.id;
                return (
                  <button
                    key={pathOption.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectEnquiryPath(pathOption.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        e.preventDefault();
                        const dir = e.key === 'ArrowRight' ? 1 : -1;
                        const nextIndex =
                          (index + dir + ENQUIRY_PATHS.length) %
                          ENQUIRY_PATHS.length;
                        selectEnquiryPath(ENQUIRY_PATHS[nextIndex].id);
                      }
                    }}
                    className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 sm:py-4 cursor-pointer ${
                      isSelected
                        ? 'border-forest-900 bg-forest-900 text-canvas shadow-[0_10px_24px_-14px_rgba(6,41,18,0.45)] focus-visible:outline-earth-100'
                        : 'border-border-hairline bg-surface text-ink-900 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_8px_20px_-16px_rgba(6,41,18,0.2)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-sans text-xs font-semibold tracking-[0.06em] tabular-nums ${
                          isSelected ? 'text-earth-100' : 'text-earth-700'
                        }`}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-semibold sm:text-base">
                        {pathOption.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <Card tone="surface" className="rounded-2xl p-6 shadow-[0_20px_52px_-28px_rgba(6,41,18,0.18)] sm:p-10">
              <div className="mb-8 flex flex-col gap-2 border-b border-border-hairline pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                <SectionHeader
                  as="h2"
                  title={activePathLabel}
                />
                <button
                  type="button"
                  onClick={() => onNavigate('what-we-do')}
                  className="inline-flex min-h-[44px] w-fit items-center text-sm font-semibold text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700 whitespace-normal sm:min-h-0 sm:whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Our Services
                </button>
              </div>

              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                {submittedSummary && (
                  <FormStatusBanner
                    status="success"
                    title={`${submittedSummary.pathLabel} submitted`}
                    message={`Thank you, ${submittedSummary.name}. Our team will review your enquiry and identify the most appropriate next step.`}
                  />
                )}

                {submitError && !submittedSummary && (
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

                {Object.keys(errors).length > 0 && !submittedSummary && (
                  <FormStatusBanner
                    status="error"
                    title="Please review the highlighted fields"
                    message="Check the required fields and verification step below before submitting."
                  />
                )}

                {/* Honeypot anti-spam trap */}
                <div
                  className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
                  aria-hidden="true"
                >
                  <label htmlFor="contact-gotcha-field">Leave this field empty</label>
                  <input
                    id="contact-gotcha-field"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Row 1: Name & Organisation */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-name"
                    label="Name"
                    required
                    error={errors.fullName}
                  >
                    <TextInput
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      hasError={Boolean(errors.fullName)}
                    />
                  </FormField>

                  <FormField
                    id="contact-organisation"
                    label={
                      isOrganisationOptional
                        ? 'Organisation (optional)'
                        : 'Organisation'
                    }
                    required={!isOrganisationOptional}
                    error={isOrganisationOptional ? undefined : errors.organisation}
                  >
                    <TextInput
                      id="contact-organisation"
                      type="text"
                      placeholder={
                        isOrganisationOptional
                          ? 'Optional institution, company, NGO, or cooperative'
                          : 'Institution, company, NGO, or cooperative'
                      }
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      hasError={
                        !isOrganisationOptional && Boolean(errors.organisation)
                      }
                    />
                  </FormField>
                </div>

                {/* Row 2: Role & Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-role"
                    label="Role"
                    required
                    error={errors.role}
                  >
                    <TextInput
                      id="contact-role"
                      type="text"
                      placeholder="Your role or position"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      hasError={Boolean(errors.role)}
                    />
                  </FormField>

                  <FormField
                    id="contact-email"
                    label="Email"
                    required
                    error={errors.email}
                  >
                    <TextInput
                      id="contact-email"
                      type="email"
                      placeholder="Enter email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      hasError={Boolean(errors.email)}
                    />
                  </FormField>
                </div>

                {/* Row 3: Phone (optional) & Country / County */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-phone"
                    label="Phone (optional)"
                  >
                    <TextInput
                      id="contact-phone"
                      type="tel"
                      placeholder="Optional phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </FormField>

                  <FormField
                    id="contact-location"
                    label="Country / county"
                    required
                    error={errors.location}
                  >
                    <TextInput
                      id="contact-location"
                      type="text"
                      placeholder="Country and county"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      hasError={Boolean(errors.location)}
                    />
                  </FormField>
                </div>

                {/* Row 4: Area of interest */}
                <FormField
                  id="contact-service"
                  label="Area of interest"
                  required
                  error={errors.areaOfInterest}
                >
                  <SelectInput
                    id="contact-service"
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                    hasError={Boolean(errors.areaOfInterest)}
                  >
                    <option value="">Select service area</option>
                    {SERVICE_ITEMS.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.label}
                      </option>
                    ))}
                  </SelectInput>
                </FormField>

                {/* Row 5: Brief project description */}
                <FormField
                  id="contact-description"
                  label="Brief project description"
                  required
                  error={errors.description}
                >
                  <TextArea
                    id="contact-description"
                    rows={5}
                    placeholder="Share your environmental, climate, agriculture or community development challenge"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    hasError={Boolean(errors.description)}
                  />
                </FormField>

                {/* Row 6: Expected timeline & Approximate budget range (optional) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-timeline"
                    label="Expected timeline"
                    required
                    error={errors.timeline}
                  >
                    <TextInput
                      id="contact-timeline"
                      type="text"
                      placeholder="Target start or duration"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      hasError={Boolean(errors.timeline)}
                    />
                  </FormField>

                  <FormField
                    id="contact-budget"
                    label="Approximate budget range (optional)"
                  >
                    <TextInput
                      id="contact-budget"
                      type="text"
                      placeholder="Optional budget indication"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                    />
                  </FormField>
                </div>

                {/* Row 7: Documents note */}
                <p className="rounded-xl border border-border-hairline border-l-4 border-l-earth-500/70 bg-canvas px-4 py-3.5 text-sm leading-relaxed text-ink-700">
                  Have documents to share? We&apos;ll reply to your enquiry and
                  you can send them then.
                </p>

                {/* Row 8: Spam Protection Check */}
                <FormField
                  id="contact-spam-check"
                  label={`Spam protection: What is ${challenge.a} + ${challenge.b}?`}
                  required
                  error={errors.spamCheck}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative min-w-[130px] flex-1 max-w-[180px]">
                      <TextInput
                        id="contact-spam-check"
                        type="text"
                        inputMode="numeric"
                        placeholder="Enter sum"
                        value={challengeAnswer}
                        onChange={(e) => setChallengeAnswer(e.target.value)}
                        hasError={Boolean(errors.spamCheck)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={refreshChallenge}
                      aria-label="Generate a new verification question"
                      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-border-strong/80 bg-canvas px-4 text-xs font-semibold text-ink-700 transition-colors duration-150 hover:border-forest-800/70 hover:bg-surface hover:text-forest-900 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>New check</span>
                    </button>
                    <ShieldCheck
                      className="hidden h-5 w-5 text-forest-700 sm:block"
                      aria-hidden="true"
                    />
                  </div>
                </FormField>

                {/* Row 9: Consent & Optional Communications Checkboxes */}
                <FormField
                  id="contact-consent"
                  label="Consent to be contacted"
                  required
                  asGroup
                  error={errors.consent}
                >
                  <div className="flex flex-col gap-3">
                    <CheckboxField
                      id="contact-consent"
                      label={
                        <>
                          I agree to be contacted by EcoStawi Ltd regarding my
                          enquiry and acknowledge that I have read the{' '}
                          <a
                            href={getPathFromRoute('privacy')}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onNavigate('privacy');
                            }}
                            className="font-semibold text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700"
                          >
                            Privacy Policy
                          </a>{' '}
                          and{' '}
                          <a
                            href={getPathFromRoute('terms')}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onNavigate('terms');
                            }}
                            className="font-semibold text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 hover:decoration-earth-700"
                          >
                            Terms of Use
                          </a>
                          .
                        </>
                      }
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      hasError={Boolean(errors.consent)}
                    />

                    <CheckboxField
                      id="contact-marketing-optin"
                      label="I would also like to receive occasional updates, news and communications from EcoStawi Ltd. (Optional)"
                      checked={marketingOptIn}
                      onChange={(e) => setMarketingOptIn(e.target.checked)}
                    />
                  </div>
                </FormField>

                <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                  </Button>
                  {submittedSummary && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto"
                      onClick={handleReset}
                    >
                      Submit Another Enquiry
                    </Button>
                  )}
                </div>
              </form>
            </Card>

            <p className="type-small text-ink-700 px-1">
              Our team will review your enquiry and identify the most appropriate
              next step.
            </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
