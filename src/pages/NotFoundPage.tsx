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
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <Card tone="surface" className="flex flex-col gap-6 rounded-2xl p-8 sm:p-12 lg:col-span-8">
            <p className="type-kicker text-earth-700">404 · Page not found</p>
            <h1 className="type-h1 text-ink-900">
              We could not find that page.
            </h1>
            <p className="type-lead max-w-[60ch] text-ink-700">
              The address you entered may have moved or is not available. You
              can return to the homepage, browse our service areas, or submit an
              enquiry through the contact form.
            </p>
            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('home')}
              >
                Back to Home
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('what-we-do')}
              >
                {PRIMARY_CTAS.exploreServices}
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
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
