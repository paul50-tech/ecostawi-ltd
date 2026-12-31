import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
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
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 16 : y > 32));
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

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
    <>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? 'border-border-strong/75 bg-canvas/98 shadow-[0_10px_30px_-20px_rgba(6,41,18,0.3)]'
            : 'border-border-hairline bg-canvas/95 shadow-none'
        }`}
      >
        <div
          className={`eco-container flex items-center justify-between gap-4 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:gap-8 ${
            isScrolled ? 'h-[58px] sm:h-[60px]' : 'h-[70px] sm:h-[74px]'
          }`}
        >
          {/* Zone 1: Brand Logo */}
          <a
            href={getPathFromRoute('home')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="EcoStawi home"
            className="inline-flex min-h-[44px] items-center shrink-0 rounded-md focus-visible:outline-offset-4"
          >
            <BrandLogo
              blendOnLight
              className={`transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isScrolled ? 'h-9 sm:h-[38px]' : 'h-11 sm:h-12'
              }`}
              priority
            />
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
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
                      data-active={isServiceRoute ? 'true' : 'false'}
                      className={`eco-nav-link inline-flex items-center gap-1.5 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                        isServiceRoute
                          ? 'font-semibold text-forest-900'
                          : 'font-medium text-ink-700 hover:text-forest-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          dropdownOpen ? 'rotate-180 text-forest-900' : 'text-ink-500'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {dropdownOpen && (
                      <div
                        role="menu"
                        aria-label="What We Do services"
                        className="animate-menu-in absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[340px] z-50"
                      >
                        <div className="overflow-hidden rounded-2xl border border-border-hairline bg-surface p-2.5 shadow-[0_24px_52px_-16px_rgba(6,41,18,0.25)] ring-1 ring-forest-900/[0.04]">
                          <a
                            ref={firstMenuItemRef}
                            role="menuitem"
                            href={getPathFromRoute('what-we-do')}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick('what-we-do');
                            }}
                            className={`group flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors duration-150 ${
                              currentRoute === 'what-we-do'
                                ? 'bg-forest-50 text-forest-900 ring-1 ring-forest-900/10'
                                : 'text-forest-900 hover:bg-canvas'
                            }`}
                          >
                            <span>All Services Overview</span>
                            <ChevronRight
                              className="h-4 w-4 shrink-0 text-forest-700/70 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>
                          <div
                            className="my-2 border-t border-border-hairline"
                            aria-hidden="true"
                          />
                          <ul className="flex flex-col gap-0.5">
                            {item.children.map((service) => {
                              const isCurrentService = currentRoute === service.id;
                              return (
                                <li key={service.id}>
                                  <a
                                    role="menuitem"
                                    href={getPathFromRoute(service.id)}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleLinkClick(service.id);
                                    }}
                                    className={`group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                                      isCurrentService
                                        ? 'bg-forest-50 font-semibold text-forest-900 ring-1 ring-forest-900/10'
                                        : 'text-ink-700 hover:bg-canvas hover:text-forest-900'
                                    }`}
                                  >
                                    <span className="leading-snug">{service.label}</span>
                                    <ChevronRight
                                      className={`h-3.5 w-3.5 shrink-0 transition-[opacity,transform] duration-150 ${
                                        isCurrentService
                                          ? 'text-leaf-600 opacity-100'
                                          : 'text-ink-500 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100'
                                      }`}
                                      aria-hidden="true"
                                    />
                                  </a>
                                </li>
                              );
                            })}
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
                  data-active={isActive ? 'true' : 'false'}
                  className={`eco-nav-link py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-forest-900'
                      : 'font-medium text-ink-700 hover:text-forest-900'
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
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-hairline bg-surface text-forest-900 shadow-[0_1px_2px_rgba(6,41,18,0.04)] transition-colors duration-150 hover:border-border-strong hover:bg-surface-muted lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Full-Screen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="animate-menu-in fixed inset-0 z-50 flex flex-col bg-canvas lg:hidden"
        >
          {/* Full-screen top bar keeping the blended logo and close control aligned */}
          <div className="border-b border-border-hairline bg-canvas">
            <div className="eco-container flex h-[70px] items-center justify-between gap-4 sm:h-[74px]">
              <a
                href={getPathFromRoute('home')}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('home');
                }}
                aria-label="EcoStawi home"
                className="inline-flex min-h-[44px] items-center shrink-0 rounded-md focus-visible:outline-offset-4"
              >
                <BrandLogo blendOnLight className="h-11 sm:h-12" />
              </a>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileMenuOpen(false);
                  mobileToggleRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-hairline bg-surface text-forest-900 shadow-[0_1px_2px_rgba(6,41,18,0.04)] transition-colors duration-150 hover:border-border-strong hover:bg-surface-muted cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Editorial Full-Screen Link List */}
          <nav
            aria-label="Mobile navigation"
            className="eco-container flex flex-1 flex-col overflow-y-auto py-8"
          >
            <div className="flex flex-col border-b border-border-strong/60">
              {PRIMARY_NAV_ITEMS.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.id}
                      className="border-t border-border-strong/60"
                    >
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`flex min-h-[60px] w-full items-center justify-between gap-4 py-3 text-left font-serif text-2xl font-medium transition-colors cursor-pointer sm:text-[1.75rem] ${
                          isServiceRoute
                            ? 'border-l-2 border-leaf-600 pl-3.5 text-forest-900'
                            : 'text-ink-900 hover:text-forest-900'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-ink-500 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            mobileServicesOpen ? 'rotate-180 text-forest-900' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {mobileServicesOpen && (
                        <div className="animate-menu-in mb-4 flex flex-col gap-1 border-l border-border-hairline pl-4 ml-1">
                          <a
                            href={getPathFromRoute('what-we-do')}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick('what-we-do');
                            }}
                            className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                              currentRoute === 'what-we-do'
                                ? 'bg-forest-50 text-forest-900'
                                : 'text-forest-900 hover:bg-surface'
                            }`}
                          >
                            <span>All Services Overview</span>
                            <ChevronRight
                              className="h-4 w-4 shrink-0 text-forest-700/70"
                              aria-hidden="true"
                            />
                          </a>
                          {item.children.map((service) => (
                            <a
                              key={service.id}
                              href={getPathFromRoute(service.id)}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(service.id);
                              }}
                              className={`flex min-h-[44px] items-center rounded-xl px-3 py-2 text-[0.9375rem] leading-snug transition-colors ${
                                currentRoute === service.id
                                  ? 'bg-forest-50 font-semibold text-forest-900'
                                  : 'text-ink-700 hover:bg-surface hover:text-forest-900'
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
                    className={`flex min-h-[60px] items-center justify-between border-t border-border-strong/60 py-3 font-serif text-2xl font-medium transition-colors sm:text-[1.75rem] ${
                      isActive
                        ? 'border-l-2 border-leaf-600 pl-3.5 text-forest-900'
                        : 'text-ink-900 hover:text-forest-900'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Bottom-pinned Primary CTA with safe-area padding */}
          <div className="border-t border-border-hairline bg-surface/90 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="eco-container">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => handleLinkClick('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
