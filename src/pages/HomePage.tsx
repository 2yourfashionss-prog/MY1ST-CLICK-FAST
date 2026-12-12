import { ArrowRight, Phone } from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { BrandLogo } from '../components/BrandLogo';
import { QrStandVisual } from '../components/QrStandVisual';
import { ConnectedPlatformsList } from '../components/ConnectedPlatformsList';
import { REFERENCE_CARDS_IMAGE, REFERENCE_STAND_IMAGE } from '../data/serviceDetails';
import { buildWhatsAppLink, extractPhoneDigits } from '../utils/formatters';

export function HomePage() {
  const { data } = useSiteData();
  const { homepage, contact } = data;

  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/',
      'Click-Fast Technology — One Scan. Every Connection.',
      homepage.heroIntro
    )
  );

  const phoneDigits = extractPhoneDigits(contact.phone);
  const whatsappUrl = buildWhatsAppLink(
    contact.whatsappNumber || contact.phone,
    'Hello Sam, I would like to enquire about Click-Fast Technology acrylic dynamic QR stands.'
  );

  return (
    <div>
      {/* 1. Hero Section — Pink to Yellow Brand Backbone with High-Contrast Charcoal Ink */}
      <section className="cft-brand-gradient text-[var(--clr-text)] border-b border-[var(--clr-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <BrandLogo variant="horizontal" size="md" />

              <h1 className="text-[clamp(2.35rem,4.6vw,3.75rem)] leading-[1.08] font-display font-bold tracking-tight text-[var(--clr-text)]">
                {homepage.heroTagline}
              </h1>

              <p className="text-base sm:text-lg text-[var(--clr-text)]/90 leading-relaxed max-w-xl font-medium">
                {homepage.heroIntro}
              </p>

              {/* Primary CTA + Quick Services Link */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold cft-btn-charcoal"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4 text-[var(--clr-accent)]" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[var(--radius-card)] text-sm font-semibold bg-white text-[var(--clr-text)] border border-[var(--clr-text)]/15 hover:bg-[var(--clr-bg)] transition-colors"
                >
                  Explore Services
                </Link>
              </div>

              {/* Direct Clickable Contact for Sam */}
              <div className="pt-4 border-t border-[var(--clr-text)]/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--clr-text)]">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{contact.contactPerson}:</span>
                  {phoneDigits ? (
                    <a
                      href={`tel:+${phoneDigits}`}
                      className="font-mono-tabular underline underline-offset-4"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <span>{contact.phone}</span>
                  )}
                </span>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    WhatsApp Now
                  </a>
                )}
              </div>
            </div>

            {/* Animated Acrylic QR Stand Connectivity Visual */}
            <div className="lg:col-span-5">
              <QrStandVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Single Core Highlight & Connected Profiles Row (Off-White Canvas) */}
      <section className="bg-[var(--clr-bg)] border-b border-[var(--clr-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl border-l-4 border-[var(--clr-red)] pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--clr-red)] flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--clr-accent)]" aria-hidden="true" />
              One Stand · Multiple Destinations
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-[var(--clr-text)]">
              {homepage.highlightStatement}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <ConnectedPlatformsList />
            </div>

            {/* Uploaded Real Countertop Stand & Branded Cards Reference Showcase */}
            <div className="lg:col-span-5 space-y-5">
              <figure className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/22 border-t-[3px] border-t-[var(--clr-red)] p-5 shadow-[0_14px_32px_-24px_rgba(36,33,42,0.26)]">
                <div className="rounded-xl bg-[linear-gradient(145deg,#FFF3F6_0%,#FAF8F4_100%)] p-4 flex items-center justify-center">
                  <img
                    src={REFERENCE_STAND_IMAGE.src}
                    alt={REFERENCE_STAND_IMAGE.alt}
                    width={REFERENCE_STAND_IMAGE.width}
                    height={REFERENCE_STAND_IMAGE.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-[205px] max-h-[240px] h-auto object-contain mx-auto drop-shadow-[0_12px_20px_rgba(36,33,42,0.16)]"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-display font-bold text-[var(--clr-text)]">
                      Acrylic Google Review &amp; QR Stand
                    </p>
                    <p className="text-xs text-[var(--clr-muted)] mt-0.5">
                      Custom logo &amp; Tap/Scan countertop stand
                    </p>
                  </div>
                  <Link
                    to="/services/srv-dynamic-qr-stand"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--clr-red-deep)] hover:underline shrink-0"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </figcaption>
              </figure>

              <figure className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/22 border-t-[3px] border-t-[var(--clr-primary)] p-5 shadow-[0_14px_32px_-24px_rgba(36,33,42,0.26)]">
                <div className="rounded-xl bg-[linear-gradient(145deg,#FFF5F8_0%,#FAF8F4_100%)] p-4 flex items-center justify-center">
                  <img
                    src={REFERENCE_CARDS_IMAGE.src}
                    alt={REFERENCE_CARDS_IMAGE.alt}
                    width={REFERENCE_CARDS_IMAGE.width}
                    height={REFERENCE_CARDS_IMAGE.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-[225px] max-h-[240px] h-auto object-contain mx-auto drop-shadow-[0_12px_20px_rgba(36,33,42,0.16)]"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-display font-bold text-[var(--clr-text)]">
                      Google, Instagram &amp; Facebook Cards
                    </p>
                    <p className="text-xs text-[var(--clr-muted)] mt-0.5">
                      Branded Tap &amp; QR review and follow cards
                    </p>
                  </div>
                  <Link
                    to="/services/srv-instagram-social"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--clr-red-deep)] hover:underline shrink-0"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Clean Direct Links to Dedicated Pages */}
          <div className="mt-10 pt-6 border-t border-[var(--clr-border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
              <Link to="/services" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                View Services <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/where-it-fits" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                Where It Fits <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/pricing" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                Pricing <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
