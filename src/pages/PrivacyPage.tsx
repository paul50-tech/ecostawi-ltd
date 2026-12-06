import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';

export interface PrivacyPageProps {
  onNavigate: (route: RouteId) => void;
}

const PRIVACY_SECTIONS = [
  {
    title: '1. Information you provide through our enquiry forms',
    body: [
      'When you submit a General enquiry, Request a proposal, Careers / partner enquiry, or Partner enquiry on this website, you may provide your name, organisation, role, email address, optional phone number, country or county, area of interest, brief project or partnership description, expected timeline, optional approximate budget range, and any supporting file you choose to attach.',
    ],
  },
  {
    title: '2. How we use submitted information',
    body: [
      'Our team uses the information you provide strictly to review your enquiry, identify the most appropriate next step, assess potential project scope or partnership alignment, and respond to you where you have given consent to be contacted.',
      'We do not sell, rent, or trade your personal information to third parties for marketing purposes.',
    ],
  },
  {
    title: '3. Cookies and browser storage',
    body: [
      'This website uses essential browser storage solely to remember your cookie notice preference. We do not place third-party advertising trackers or behavioural profiling cookies on visitors to this site.',
    ],
  },
  {
    title: '4. Data retention and security',
    body: [
      'Information submitted through enquiry forms is reviewed by authorised EcoStawi Ltd personnel and retained only as long as reasonably necessary to respond to your enquiry or evaluate a proposed project or partnership.',
    ],
  },
  {
    title: '5. Your privacy enquiries',
    body: [
      'If you wish to request access to, correction of, or removal of enquiry information you have submitted, please get in touch using our Contact form and select General enquiry.',
    ],
  },
] as const;

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div>
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container max-w-3xl">
          <SectionHeader
            as="h1"
            title="Privacy Policy"
            lead="How EcoStawi Ltd handles personal and enquiry information submitted through this website."
          />
        </div>
      </section>

      <section className="eco-section-md bg-surface">
        <div className="eco-container max-w-3xl">
          <div className="flex flex-col gap-10">
            {PRIVACY_SECTIONS.map((section) => (
              <div
                key={section.title}
                className="flex flex-col gap-3 border-b border-border-hairline pb-8 last:border-b-0 last:pb-0"
              >
                <h2 className="type-h3 text-ink-900">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="type-body text-ink-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                variant="primary"
                size="md"
                onClick={() => onNavigate('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => onNavigate('home')}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
