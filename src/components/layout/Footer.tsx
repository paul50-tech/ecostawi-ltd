import {
  getPathFromRoute,
  PRIMARY_CTAS,
  SERVICE_ITEMS,
  type RouteId,
} from '../../data/navigation';
import { Button, TextLink } from '../ui/Button';

export interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (route: RouteId) => {
    onNavigate(route);
  };

  return (
    <footer className="bg-forest-950 text-canvas border-t border-forest-800">
      <div className="eco-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <a
              href={getPathFromRoute('home')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              className="font-serif text-2xl font-medium tracking-tight text-canvas w-fit focus-visible:outline-amber-100"
            >
              EcoStawi
            </a>
            <p className="type-body max-w-sm text-canvas/85">
              Kenya-based environmental, climate and technology enterprise.
            </p>
            <div className="pt-1">
              <Button
                variant="on-dark"
                size="md"
                onClick={() => handleNav('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div className="flex flex-col gap-3">
              <h2 className="font-sans text-sm font-semibold text-amber-100">
                Enterprise
              </h2>
              <ul className="flex flex-col gap-2.5 text-sm text-canvas/85">
                <li>
                  <a
                    href={getPathFromRoute('home')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('home');
                    }}
                    className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={getPathFromRoute('about')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('about');
                    }}
                    className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href={getPathFromRoute('technology')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('technology');
                    }}
                    className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                  >
                    Technology
                  </a>
                </li>
                <li>
                  <a
                    href={getPathFromRoute('partners')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('partners');
                    }}
                    className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                  >
                    Partners
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-sans text-sm font-semibold text-amber-100">
                What We Do
              </h2>
              <ul className="flex flex-col gap-2.5 text-sm text-canvas/85">
                <li>
                  <a
                    href={getPathFromRoute('what-we-do')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('what-we-do');
                    }}
                    className="font-medium text-canvas hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                  >
                    All Services
                  </a>
                </li>
                {SERVICE_ITEMS.map((service) => (
                  <li key={service.id}>
                    <a
                      href={getPathFromRoute(service.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(service.id);
                      }}
                      className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-sans text-sm font-semibold text-amber-100">
                Enquiries
              </h2>
              <p className="text-sm leading-relaxed text-canvas/85">
                Project, institutional, and technical enquiries are handled
                directly through our contact form.
              </p>
              <div className="pt-1">
                <TextLink
                  tone="light"
                  href={getPathFromRoute('contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('contact');
                  }}
                >
                  Open Contact Form
                </TextLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-canvas/85 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} EcoStawi Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={getPathFromRoute('privacy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('privacy');
              }}
              className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
            >
              Privacy Policy
            </a>
            <a
              href={getPathFromRoute('terms')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('terms');
              }}
              className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
            >
              Terms of Use
            </a>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100 cursor-pointer"
            >
              Cookie Notice
            </button>
            <a
              href={getPathFromRoute('contact')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="hover:text-white hover:underline underline-offset-4 focus-visible:outline-amber-100"
            >
              Contact Form
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
