import {
  getPathFromRoute,
  PRIMARY_CTAS,
  SERVICE_ITEMS,
  type RouteId,
} from '../../data/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { Button, TextLink } from '../ui/Button';

export interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenCookieSettings: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'YouTube',
    href: 'https://youtube.com/@ecostawi',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ecostawi_',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597556904355',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/ecostawi_',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ecostawi/',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@ecostawi.ltd',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
      </svg>
    ),
  },
] as const;

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (route: RouteId) => {
    onNavigate(route);
  };

  return (
    <footer className="relative overflow-hidden border-t border-forest-800 bg-forest-950 text-canvas">
      {/* Subtle tonal depth wash keeping deep forest green calm and legible */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(12,98,41,0.34)_0%,_transparent_58%)]"
        aria-hidden="true"
      />

      <div className="eco-container relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand, Tagline & Social Links */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <a
              href={getPathFromRoute('home')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="EcoStawi home"
              className="inline-flex w-fit items-center rounded-xl bg-white px-4 py-2.5 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.45)] ring-1 ring-white/25 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-earth-100"
            >
              <BrandLogo className="h-11 sm:h-12" />
            </a>
            <p className="type-body max-w-sm text-canvas/85">
              Kenya-based environmental, climate and technology enterprise.
            </p>
            <div>
              <Button
                variant="on-dark"
                size="md"
                onClick={() => handleNav('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1" aria-label="Social media">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={social.name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-forest-900/75 text-canvas/90 transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-leaf-600 hover:bg-leaf-600 hover:text-white focus-visible:outline-earth-100"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap & Contact Columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8 lg:gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="border-b border-white/15 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-earth-100">
                Enterprise
              </h2>
              <ul className="flex flex-col gap-0.5 text-sm text-canvas/85 sm:gap-3">
                <li>
                  <a
                    href={getPathFromRoute('home')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('home');
                    }}
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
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
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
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
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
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
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
                  >
                    Partners
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="border-b border-white/15 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-earth-100">
                What We Do
              </h2>
              <ul className="flex flex-col gap-0.5 text-sm text-canvas/85 sm:gap-3">
                <li>
                  <a
                    href={getPathFromRoute('what-we-do')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('what-we-do');
                    }}
                    className="inline-flex min-h-[44px] items-center font-semibold text-canvas transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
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
                      className="inline-flex min-h-[44px] items-center py-1 leading-snug transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0 sm:py-0"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="border-b border-white/15 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-earth-100">
                Contact
              </h2>
              <ul className="flex flex-col gap-1 text-sm text-canvas/85 sm:gap-3">
                <li>
                  <a
                    href="mailto:info@ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-canvas transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0 sm:break-normal"
                  >
                    info@ecostawi.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+254187449426"
                    className="inline-flex min-h-[44px] items-center tabular-nums transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
                  >
                    +254 187 449426
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+254187449427"
                    className="inline-flex min-h-[44px] items-center tabular-nums transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
                  >
                    +254 187 449427
                  </a>
                </li>
                <li className="py-1 sm:py-0">P.O.Box 6092 - 00100, Nairobi</li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/hVnXDX292Wv9PRnf7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center py-1 leading-relaxed transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0 sm:py-0"
                  >
                    Railways Court, Utawala, Nairobi
                    <br />
                    Next to Muungano Police Station
                  </a>
                </li>
              </ul>
              <div className="pt-2">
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

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-canvas/85 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} EcoStawi Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:gap-y-2">
            <a
              href={getPathFromRoute('privacy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('privacy');
              }}
              className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
            >
              Privacy Policy
            </a>
            <a
              href={getPathFromRoute('terms')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('terms');
              }}
              className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
            >
              Terms of Use
            </a>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0 cursor-pointer"
            >
              Cookie Notice
            </button>
            <a
              href={getPathFromRoute('contact')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline-earth-100 sm:min-h-0"
            >
              Contact Form
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
