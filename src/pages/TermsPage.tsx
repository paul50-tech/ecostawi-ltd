import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';

export interface TermsPageProps {
  onNavigate: (route: RouteId) => void;
}

const TERMS_SECTIONS = [
  {
    title: '1. About this website',
    body: [
      'This website is operated by EcoStawi Ltd to provide general information about our environmental, climate-smart agriculture, digital intelligence, biodiversity, carbon and nature finance support, and community enterprise services.',
    ],
  },
  {
    title: '2. Informational purpose only',
    body: [
      'Content on this website is provided for general institutional and commercial information. Submitting an enquiry, proposal request, or partnership form through this site does not create a client, advisory, employment, or partnership agreement. Formal engagements proceed only under written terms agreed separately with EcoStawi Ltd.',
    ],
  },
  {
    title: '3. Specialist and regulated services',
    body: [
      'Where an assignment requires specialist or regulated services, EcoStawi Ltd works with appropriately qualified professionals according to the scope and jurisdiction of the engagement.',
    ],
  },
  {
    title: '4. Intellectual property and site materials',
    body: [
      'All text, design elements, photographs, and materials published on this website are the property of EcoStawi Ltd or used with permission. You may view and reference pages for legitimate institutional evaluation, provided materials are not copied, republished, or used commercially without prior written consent.',
    ],
  },
  {
    title: '5. Acceptable use',
    body: [
      'Visitors must not misuse this website, submit automated spam through enquiry forms, or attempt to disrupt the availability or security of the site.',
    ],
  },
  {
    title: '6. Questions about these terms',
    body: [
      'If you have questions regarding these Terms of Use, please submit a General enquiry through our Contact form.',
    ],
  },
] as const;

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div>
      <section className="eco-section-md border-b border-border-hairline bg-canvas">
        <div className="eco-container max-w-3xl">
          <SectionHeader
            as="h1"
            title="Terms of Use"
            lead="Terms governing access to and use of the EcoStawi Ltd website and enquiry forms."
          />
        </div>
      </section>

      <section className="eco-section-md bg-surface">
        <div className="eco-container max-w-3xl">
          <div className="flex flex-col gap-10">
            {TERMS_SECTIONS.map((section) => (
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
