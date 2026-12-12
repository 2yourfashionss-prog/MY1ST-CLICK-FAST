import { useEffect } from 'react';
import { ArrowRight, Check, MessageSquare } from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHeader } from '../components/PageHeader';
import { ServiceBrandLogo } from '../components/ServiceBrandLogo';
import {
  getServiceDetail,
  REFERENCE_CARDS_IMAGE,
  REFERENCE_STAND_IMAGE,
} from '../data/serviceDetails';
import { buildWhatsAppLink } from '../utils/formatters';

export function ServicesPage() {
  const { data } = useSiteData();
  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/services',
      'Smart Digital Tools for Better Customer Connections | Click-Fast Technology',
      'From one smart QR stand, help your customers reach your WhatsApp, payments, business profile, website, and social platforms effortlessly.'
    )
  );

  const publishedServices = data.services.filter((s) => s.published);

  return (
    <div className="bg-[var(--clr-bg)]">
      {/* Distinctive Crimson-Red & Pink-Gradient Editorial Page Header */}
      <section className="relative bg-white border-b border-[#D9234B]/20 overflow-hidden">
        <div className="h-1.5 w-full cft-pink-red-gradient" aria-hidden="true" />
        <div className="bg-[linear-gradient(135deg,rgba(217,35,75,0.08)_0%,rgba(240,90,145,0.07)_52%,rgba(244,200,74,0.11)_100%)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <Breadcrumbs items={[{ label: 'Services' }]} />

            <div className="mt-5 max-w-3xl border-l-4 border-[var(--clr-red)] pl-4 sm:pl-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--clr-red)]">
                <span className="w-2 h-2 rounded-full bg-[var(--clr-accent)]" aria-hidden="true" />
                Click-Fast Technology Services
              </p>
              <h1 className="mt-2 text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.12] font-display font-bold tracking-tight text-[var(--clr-text)]">
                Smart Digital Tools for Better Customer Connections
              </h1>
              <div className="mt-3.5 h-1 w-28 rounded-full cft-pink-red-gradient" aria-hidden="true" />
              <p className="mt-4 text-sm sm:text-base text-[var(--clr-text)]/85 leading-relaxed">
                From one smart QR stand, help your customers reach your WhatsApp, payments, business profile, website, and social platforms effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Redesigned Non-Repetitive Service Cards Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-4 border-b-2 border-[#D9234B]/20">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--clr-text)] inline-block pb-1.5 border-b-[3px] border-[var(--clr-red)]">
              What You Can Connect
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--clr-muted)]">
              Select any service below to see how it works at your counter and how your customers benefit.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--clr-red-soft)] border border-[#D9234B]/25 text-xs font-semibold text-[var(--clr-red-deep)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--clr-red)]" aria-hidden="true" />
            {publishedServices.length} Active Services
          </span>
        </div>

        {publishedServices.length === 0 ? (
          <div className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/20 p-8 text-center">
            <p className="text-base font-semibold text-[var(--clr-text)]">
              No services are currently published.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {publishedServices.map((service, index) => {
              const detail = getServiceDetail(service);
              const isStandSpotlight = service.id === 'srv-dynamic-qr-stand';
              const isSocialCardsSpotlight = service.id === 'srv-instagram-social';
              const isCustomBanner = service.id === 'srv-custom-setup';

              /* 1. Flagship Visual Split Card — Dynamic QR Stand or Website & Social Media Links */
              if (isStandSpotlight || isSocialCardsSpotlight) {
                const media = isStandSpotlight ? REFERENCE_STAND_IMAGE : REFERENCE_CARDS_IMAGE;
                return (
                  <article
                    key={service.id}
                    className="md:col-span-2 lg:col-span-4 rounded-[var(--radius-card)] bg-white border border-[#D9234B]/25 shadow-[0_16px_36px_-26px_rgba(36,33,42,0.28)] hover:border-[var(--clr-red)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div className="h-1 w-full cft-pink-red-gradient" aria-hidden="true" />
                    <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center flex-1">
                      <div className="sm:col-span-7 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center gap-3.5">
                            <ServiceBrandLogo iconKey={service.iconKey} size="md" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--clr-red)]">
                              {isStandSpotlight ? 'Countertop Hub' : 'Branded Cards & Links'}
                            </span>
                          </div>

                          <h3 className="mt-4 text-xl sm:text-2xl font-display font-bold text-[var(--clr-text)] tracking-tight">
                            {service.name}
                          </h3>
                          <p className="mt-2.5 text-sm text-[var(--clr-muted)] leading-relaxed">
                            {service.description}
                          </p>

                          <div className="mt-4 rounded-xl bg-[var(--clr-red-soft)] border border-[#D9234B]/18 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[var(--clr-text)]">
                            <span className="w-2 h-2 rounded-full bg-[var(--clr-accent)] ring-2 ring-[#D9234B]/25 shrink-0 mt-1" aria-hidden="true" />
                            <span>
                              <strong className="font-semibold text-[var(--clr-red-deep)]">Benefit:</strong>{' '}
                              {detail.customerBenefit}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#D9234B]/15 flex flex-wrap items-center gap-3">
                          <Link
                            to={`/services/${service.id}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold cft-btn-accent"
                          >
                            View Details
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                          <Link
                            to="/contact"
                            className="text-xs font-semibold text-[var(--clr-red-deep)] hover:underline"
                          >
                            Enquire Now
                          </Link>
                        </div>
                      </div>

                      {/* Matched Authentic Uploaded Reference Photo */}
                      <div className="sm:col-span-5">
                        <div className="rounded-xl bg-[linear-gradient(145deg,#FFF3F6_0%,#FAF8F4_100%)] border border-[#D9234B]/15 p-3.5 flex items-center justify-center">
                          <img
                            src={media.src}
                            alt={media.alt}
                            width={media.width}
                            height={media.height}
                            loading={isStandSpotlight ? 'eager' : 'lazy'}
                            decoding="async"
                            className="w-full max-w-[180px] sm:max-w-[195px] max-h-[225px] h-auto object-contain mx-auto drop-shadow-[0_12px_20px_rgba(36,33,42,0.16)]"
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              /* 2. Full-Width Charcoal Signature Card — Customize Your Business QR Experience */
              if (isCustomBanner) {
                return (
                  <article
                    key={service.id}
                    className="md:col-span-2 lg:col-span-6 rounded-[var(--radius-card)] bg-[var(--clr-text)] text-[var(--clr-bg)] border border-[#D9234B]/35 shadow-[0_20px_42px_-26px_rgba(36,33,42,0.45)] overflow-hidden"
                  >
                    <div className="h-1.5 w-full cft-pink-red-gradient" aria-hidden="true" />
                    <div className="bg-[linear-gradient(135deg,rgba(217,35,75,0.22)_0%,rgba(36,33,42,0.96)_58%,rgba(244,200,74,0.12)_100%)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4 max-w-3xl">
                        <ServiceBrandLogo iconKey={service.iconKey} size="lg" />
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--clr-accent)]">
                            Tailored to Your Storefront
                          </p>
                          <h3 className="mt-1 text-xl sm:text-2xl font-display font-bold text-white">
                            {service.name}
                          </h3>
                          <p className="mt-2 text-sm text-white/80 leading-relaxed">
                            {service.description}
                          </p>
                          <p className="mt-2.5 text-xs text-[var(--clr-accent)] font-medium">
                            {detail.customerBenefit}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                          to={`/services/${service.id}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <Link
                          to="/contact"
                          className="inline-flex items-center justify-center px-5 py-2.5 rounded-[var(--radius-card)] text-sm font-semibold border border-white/25 text-white hover:border-[var(--clr-accent)] transition-colors"
                        >
                          Contact Sam
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              }

              /* 3. Varied Editorial Standard Cards (subtle tint & accent variations for visual rhythm) */
              const variantStyles = [
                'bg-white border-[#D9234B]/22 border-t-[3px] border-t-[var(--clr-red)]',
                'bg-[#FFF6F8] border-[#D9234B]/22 border-l-[3px] border-l-[var(--clr-red)]',
                'bg-white border-[#F05A91]/28 border-t-[3px] border-t-[var(--clr-primary)]',
                'bg-[#FFF9FB] border-[#D9234B]/20 border-l-[3px] border-l-[var(--clr-primary)]',
              ];
              const cardSurface = variantStyles[index % variantStyles.length];

              return (
                <article
                  key={service.id}
                  className={`lg:col-span-2 rounded-[var(--radius-card)] border p-6 flex flex-col justify-between shadow-[0_12px_28px_-22px_rgba(36,33,42,0.22)] hover:border-[var(--clr-red)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-22px_rgba(217,35,75,0.3)] transition-all duration-200 ${cardSurface}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <ServiceBrandLogo iconKey={service.iconKey} size="md" />
                      <span className="font-mono-tabular text-[11px] font-bold px-2 py-0.5 rounded-md bg-[var(--clr-accent)]/35 text-[var(--clr-text)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-display font-bold text-[var(--clr-text)] tracking-tight">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--clr-muted)] leading-relaxed">
                      {service.description}
                    </p>

                    <p className="mt-3.5 text-xs text-[var(--clr-text)]/85 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--clr-red)] shrink-0 mt-1.5" aria-hidden="true" />
                      <span>{detail.customerBenefit}</span>
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#D9234B]/15 flex items-center justify-between gap-2">
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--clr-red-deep)] hover:text-[var(--clr-text)] transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export function PricingPage() {
  const { data } = useSiteData();
  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/pricing',
      'Pricing & Packages — Single Stand ₹1,599 | Click-Fast Technology',
      'View transparent Click-Fast Technology QR stand packages: Single Stand (₹1,599), Multi-Counter Combo (₹2,300), Multi-QR Package (₹2,500), and Custom Business Requirements.'
    )
  );

  const publishedPackages = data.pricing.filter((p) => p.published);

  // Synchronized OfferCatalog structured data for search engines and AI assistants
  useEffect(() => {
    const scriptId = 'cft-pricing-offer-catalog-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const origin = window.location.origin;
    const items = publishedPackages.map((pkg) => {
      const numericPrice = pkg.priceLabel.replace(/[^0-9]/g, '');
      const baseOffer: Record<string, unknown> = {
        '@type': 'Offer',
        name: pkg.name,
        description: `${pkg.audience}. Includes: ${pkg.features.join('; ')}.`,
        url: `${origin}/pricing`,
        seller: {
          '@type': 'Organization',
          name: 'Click-Fast Technology',
          telephone: data.contact.phone,
        },
      };
      if (numericPrice) {
        baseOffer.price = numericPrice;
        baseOffer.priceCurrency = 'INR';
      }
      return baseOffer;
    });

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Click-Fast Technology Acrylic Dynamic QR Stand Packages',
      url: `${origin}/pricing`,
      itemListElement: items,
    });
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [publishedPackages, data.contact.phone]);

  return (
    <div className="bg-[var(--clr-bg)]">
      <PageHeader
        breadcrumbs={[{ label: 'Pricing' }]}
        eyebrow="Clear, Upfront Packages"
        title="Pricing & Packages"
        description="Choose the Click-Fast Technology QR stand package that fits your counter setup, or reach out directly to Sam for multi-branch and custom requirements."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* 4-Column Responsive Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {publishedPackages.map((pkg) => {
            const hasFixedPrice = Boolean(pkg.priceLabel.trim());
            const displayPrice = hasFixedPrice ? pkg.priceLabel.trim() : 'Contact for Pricing';
            const enquiryMessage = hasFixedPrice
              ? `Hello Sam, I am interested in the ${pkg.name} (${displayPrice}) from Click-Fast Technology. Please share setup details.`
              : `Hello Sam, I have a ${pkg.name} for Click-Fast Technology QR stands. Please share custom pricing and setup details.`;

            const pkgWhatsappUrl = buildWhatsAppLink(
              data.contact.whatsappNumber || data.contact.phone,
              enquiryMessage
            );
            const contactHref = `/contact?package=${encodeURIComponent(
              hasFixedPrice ? `${pkg.name} (${displayPrice})` : pkg.name
            )}`;

            return (
              <article
                key={pkg.id}
                className={`group relative rounded-[var(--radius-card)] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                  pkg.highlighted
                    ? 'bg-[#FFF9FB] border-2 border-[#D83C79] shadow-[0_22px_42px_-24px_rgba(216,60,121,0.45)]'
                    : 'bg-white border-2 border-[#F05A91]/35 hover:border-[#D83C79]/85 shadow-[0_14px_30px_-24px_rgba(36,33,42,0.22)] hover:shadow-[0_20px_38px_-24px_rgba(216,60,121,0.3)]'
                }`}
              >
                {/* Top Brand Accent Strip */}
                <div
                  aria-hidden="true"
                  className={
                    pkg.highlighted
                      ? 'h-2 w-full cft-brand-gradient'
                      : 'h-1.5 w-full bg-[linear-gradient(90deg,rgba(240,90,145,0.55)_0%,rgba(244,200,74,0.8)_100%)]'
                  }
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Package Header Row */}
                    <div className="flex items-center justify-between gap-2 min-h-[20px]">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.11em] ${
                          pkg.highlighted ? 'text-[#D83C79]' : 'text-[#68636D]'
                        }`}
                      >
                        {pkg.highlighted ? 'Most Popular Combo' : hasFixedPrice ? 'Standard Package' : 'Tailored Setup'}
                      </span>
                      {pkg.highlighted && (
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full bg-[#F4C84A] ring-2 ring-[#D83C79]/25 shrink-0"
                        />
                      )}
                    </div>

                    <h2 className="mt-2.5 text-xl font-display font-bold text-[#24212A] leading-snug">
                      {pkg.name}
                    </h2>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#68636D] leading-relaxed min-h-[40px]">
                      {pkg.audience}
                    </p>

                    {/* Prominent Price Display */}
                    <div className="mt-5 pb-5 border-b-2 border-[#F05A91]/20">
                      {hasFixedPrice ? (
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono-tabular text-3xl sm:text-[2rem] font-extrabold tracking-tight text-[#24212A]">
                            {displayPrice}
                          </span>
                          <span className="text-xs font-semibold text-[#D83C79]">
                            package price
                          </span>
                        </div>
                      ) : (
                        <div className="py-1">
                          <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-tight text-[#D83C79]">
                            Contact for Pricing
                          </span>
                          <p className="mt-1 text-xs text-[#68636D]">
                            Custom quote shared directly by Sam
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Included Features */}
                    <ul className="mt-5 space-y-3">
                      {pkg.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#24212A] leading-snug"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#F4C84A] text-[#24212A] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_2px_6px_-2px_rgba(36,33,42,0.2)]">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Consistent Bottom-Aligned Action Buttons */}
                  <div className="mt-8 pt-5 border-t border-[#F05A91]/20 space-y-2.5">
                    <Link
                      to={contactHref}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold ${
                        pkg.highlighted ? 'cft-btn-accent' : 'cft-btn-charcoal'
                      }`}
                    >
                      {hasFixedPrice ? 'Enquire Now' : 'Contact for Pricing'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    {pkgWhatsappUrl && (
                      <a
                        href={pkgWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[var(--radius-card)] text-xs font-semibold border-2 border-[#F05A91]/30 bg-white text-[#24212A] hover:border-[#D83C79] hover:bg-[#FFF1F6] transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D83C79]" aria-hidden="true" />
                        WhatsApp Sam
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Synchronized Package Overview Table */}
        {publishedPackages.length > 0 && (
          <div className="bg-white border-2 border-[#F05A91]/30 rounded-[var(--radius-card)] overflow-hidden shadow-[0_14px_32px_-24px_rgba(36,33,42,0.2)]">
            <div className="px-6 py-4 bg-[#FFF1F6] border-b-2 border-[#F05A91]/20 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-display font-bold text-[#24212A]">
                  Package Overview Table
                </h2>
                <p className="text-xs text-[#68636D] mt-0.5">
                  Side-by-side summary of all Click-Fast Technology QR stand options.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#D83C79]">
                Direct enquiry: {data.contact.phone}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#F05A91]/20 bg-[#FFFAFC] text-xs font-bold uppercase tracking-wider text-[#68636D]">
                    <th className="py-3.5 px-6">Plan Name</th>
                    <th className="py-3.5 px-6">Pricing</th>
                    <th className="py-3.5 px-6">Best For</th>
                    <th className="py-3.5 px-6">Included Highlights</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F05A91]/15">
                  {publishedPackages.map((pkg) => (
                    <tr
                      key={pkg.id}
                      className={
                        pkg.highlighted
                          ? 'bg-[#FFF6FA]/70 hover:bg-[#FFF1F6]/80 transition-colors'
                          : 'hover:bg-[#FAF8F4] transition-colors'
                      }
                    >
                      <td className="py-4 px-6 font-display font-bold text-[#24212A] whitespace-nowrap">
                        {pkg.name}
                      </td>
                      <td className="py-4 px-6 font-mono-tabular font-bold text-[#D83C79] whitespace-nowrap">
                        {pkg.priceLabel.trim() || 'Contact for Pricing'}
                      </td>
                      <td className="py-4 px-6 text-[#24212A]/85 min-w-[200px]">
                        {pkg.audience}
                      </td>
                      <td className="py-4 px-6 text-[#68636D] min-w-[260px]">
                        {pkg.features.join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
