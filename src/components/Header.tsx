import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../hooks/useRouter';
import { BrandLogo } from './BrandLogo';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Founder', to: '/founder' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const SECONDARY_NAV = [
  { label: 'Where It Fits', to: '/where-it-fits' },
  { label: 'Knowledge Hub', to: '/knowledge' },
  { label: 'FAQ', to: '/faq' },
];

export function Header() {
  const { pathname } = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--clr-text)] focus:text-[var(--clr-bg)] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-[var(--clr-bg)]/95 backdrop-blur-sm border-b border-[var(--clr-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="Click-Fast Technology — Home"
            className="inline-flex items-center shrink-0 focus-visible:rounded-md"
          >
            <BrandLogo variant="horizontal" size="md" />
          </Link>

          {/* Primary Navigation (6 clean single-line links) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.to === '/services'
                  ? pathname === '/services' || pathname.startsWith('/services/')
                  : pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    isActive
                      ? item.to === '/founder'
                        ? 'text-[#105C43] border-[#16845B] font-semibold'
                        : 'text-[var(--clr-text)] border-[var(--clr-accent)] font-semibold'
                      : 'text-[var(--clr-muted)] border-transparent hover:text-[var(--clr-text)] hover:border-[var(--clr-primary)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact CTA on tablet + Menu Drawer trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex lg:hidden items-center justify-center px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cft-btn-accent"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="site-navigation-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open full navigation menu'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-card)] border border-[var(--clr-border)] bg-white text-[var(--clr-text)] hover:border-[var(--clr-primary)] transition-colors"
            >
              {drawerOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Full / Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Site navigation menu">
          <div
            className="fixed inset-0 bg-[#24212A]/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            id="site-navigation-drawer"
            className="relative w-full max-w-sm bg-[var(--clr-bg)] h-full overflow-y-auto border-l border-[var(--clr-border)] p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[var(--clr-border)]">
                <BrandLogo variant="horizontal" size="sm" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-card)] border border-[var(--clr-border)] bg-white text-[var(--clr-text)]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="All website pages" className="mt-6 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[var(--clr-muted)] mb-2">Main Pages</p>
                  <ul className="space-y-1">
                    {PRIMARY_NAV.map((item) => {
                      const isActive =
                        item.to === '/services'
                          ? pathname === '/services' || pathname.startsWith('/services/')
                          : pathname === item.to;
                      return (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[var(--clr-accent)] text-[var(--clr-text)] font-semibold'
                                : 'text-[var(--clr-text)] hover:bg-white'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[var(--clr-muted)] mb-2">More</p>
                  <ul className="space-y-1">
                    {SECONDARY_NAV.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                            pathname === item.to
                              ? 'bg-[var(--clr-accent)] text-[var(--clr-text)] font-semibold'
                              : 'text-[var(--clr-text)] hover:bg-white'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--clr-border)]">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold cft-btn-accent"
              >
                Contact Sam
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
