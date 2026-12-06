import { PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export interface NotFoundPageProps {
  onNavigate: (route: RouteId) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="eco-section-lg bg-canvas">
      <div className="eco-container">
        <div className="mx-auto max-w-2xl">
          <Card tone="surface" className="flex flex-col gap-6 p-8 sm:p-12">
            <p className="type-kicker text-terracotta-700">404 · Page not found</p>
            <h1 className="type-h1 text-ink-900">
              We could not find that page.
            </h1>
            <p className="type-lead text-ink-700">
              The address you entered may have moved or is not available. You
              can return to the homepage, browse our service areas, or submit an
              enquiry through the contact form.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => onNavigate('home')}
              >
                Back to Home
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => onNavigate('what-we-do')}
              >
                {PRIMARY_CTAS.exploreServices}
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => onNavigate('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
