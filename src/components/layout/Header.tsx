import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  getPathFromRoute,
  PRIMARY_CTAS,
  PRIMARY_NAV_ITEMS,
  SERVICE_ITEMS,
  type RouteId,
} from '../../data/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

export interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isServiceRoute =
    currentRoute === 'what-we-do' ||
    SERVICE_ITEMS.some((service) => service.id === currentRoute);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen, mobileMenuOpen]);

  const handleLinkClick = (route: RouteId) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="eco-container flex h-[68px] items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href={getPathFromRoute('home')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="EcoStawi home"
          className="inline-flex items-center shrink-0 rounded-md focus-visible:outline-offset-4"
        >
          <BrandLogo className="h-11 sm:h-12" priority />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.children) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setDropdownOpen(false);
                    }
                  }}
                >
                  <button
                    ref={dropdownTriggerRef}
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setDropdownOpen(true);
                        requestAnimationFrame(() => {
                          firstMenuItemRef.current?.focus();
                        });
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isServiceRoute
                        ? 'text-forest-900 underline decoration-terracotta-600 decoration-2 underline-offset-8'
                        : 'text-ink-700 hover:text-forest-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="What We Do services"
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="rounded-xl border border-border-hairline bg-surface p-2 shadow-lg">
                        <a
                          ref={firstMenuItemRef}
                          role="menuitem"
                          href={getPathFromRoute('what-we-do')}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick('what-we-do');
                          }}
                          className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                            currentRoute === 'what-we-do'
                              ? 'bg-forest-50 text-forest-900'
                              : 'text-forest-900 hover:bg-canvas'
                          }`}
                        >
                          All Services Overview
                        </a>
                        <div
                          className="my-1.5 border-t border-border-hairline"
                          aria-hidden="true"
                        />
                        <ul className="flex flex-col gap-0.5">
                          {item.children.map((service) => (
                            <li key={service.id}>
                              <a
                                role="menuitem"
                                href={getPathFromRoute(service.id)}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLinkClick(service.id);
                                }}
                                className={`block rounded-lg px-3.5 py-2 text-sm transition-colors ${
                                  currentRoute === service.id
                                    ? 'bg-forest-50 font-semibold text-forest-900'
                                    : 'text-ink-700 hover:bg-canvas hover:text-forest-900'
                                }`}
                              >
                                {service.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isActive = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={getPathFromRoute(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-forest-900 underline decoration-terracotta-600 decoration-2 underline-offset-8'
                    : 'text-ink-700 hover:text-forest-900 hover:underline hover:decoration-border-strong hover:underline-offset-8'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex"
          >
            {PRIMARY_CTAS.discussProject}
          </Button>

          <button
            ref={mobileToggleRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-hairline bg-surface text-forest-900 hover:bg-surface-muted lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-border-hairline bg-canvas lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="eco-container flex flex-col gap-1 py-5"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              if (item.children) {
                return (
                  <div key={item.id} className="border-b border-border-hairline py-1">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex min-h-[44px] w-full items-center justify-between py-2 text-left text-base font-medium text-ink-900 cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-ink-500 transition-transform duration-150 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="mb-3 flex flex-col gap-1 pl-3">
                        <a
                          href={getPathFromRoute('what-we-do')}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick('what-we-do');
                          }}
                          className="min-h-[40px] flex items-center rounded-md px-3 py-1.5 text-sm font-semibold text-forest-900 hover:bg-surface-muted"
                        >
                          All Services Overview
                        </a>
                        {item.children.map((service) => (
                          <a
                            key={service.id}
                            href={getPathFromRoute(service.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(service.id);
                            }}
                            className={`min-h-[40px] flex items-center rounded-md px-3 py-1.5 text-sm ${
                              currentRoute === service.id
                                ? 'bg-forest-50 font-semibold text-forest-900'
                                : 'text-ink-700 hover:bg-surface-muted'
                            }`}
                          >
                            {service.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={getPathFromRoute(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={currentRoute === item.id ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center border-b border-border-hairline py-2 text-base font-medium ${
                    currentRoute === item.id
                      ? 'text-terracotta-700'
                      : 'text-ink-900 hover:text-forest-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-4">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => handleLinkClick('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
