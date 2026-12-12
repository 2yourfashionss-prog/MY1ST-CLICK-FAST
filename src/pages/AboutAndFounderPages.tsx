import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Phone,
  User,
} from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  AboutConceptIcon,
  AboutConceptKey,
  AboutPlatformKey,
  AboutPlatformLogo,
  AboutSolutionStandDiagram,
} from '../components/AboutBrandVisuals';
import { WhereItFitsShowcase } from '../components/WhereItFitsShowcase';
import { extractPhoneDigits, isSafeHttpUrl } from '../utils/formatters';

export function AboutPage() {
  const { data } = useSiteData();
  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/about',
      'About Click-Fast Technology — One Smart Stand. Every Customer Connection.',
      'Click-Fast Technology creates premium acrylic dynamic QR stands that bring essential business connections together in one simple countertop scan.'
    )
  );

  const problemPoints: Array<{
    key: AboutConceptKey;
    title: string;
    detail: string;
  }> = [
    {
      key: 'cluttered-counters',
      title: 'Cluttered Counters',
      detail:
        'Separate UPI printouts, contact details, and social media information take up space.',
    },
    {
      key: 'scattered-links',
      title: 'Scattered Links',
      detail:
        'Customers have to search for different business profiles and contact options.',
    },
    {
      key: 'extra-steps',
      title: 'Extra Steps',
      detail:
        'Verbal instructions and multiple printed materials make simple interactions less convenient.',
    },
  ];

  const connectedOptions: Array<{
    platform: AboutPlatformKey;
    label: string;
    note: string;
  }> = [
    { platform: 'whatsapp', label: 'WhatsApp', note: 'Direct customer messaging' },
    { platform: 'upi', label: 'UPI Payment Option', note: 'Quick merchant payments' },
    { platform: 'instagram', label: 'Instagram', note: 'Social profile & updates' },
    {
      platform: 'google-profile',
      label: 'Google Business Profile',
      note: 'Hours, updates & feedback',
    },
    { platform: 'location-map', label: 'Location Map', note: 'Easy store directions' },
    { platform: 'contact-details', label: 'Contact Details', note: 'Direct phone access' },
    {
      platform: 'website-social',
      label: 'Website and other available social links',
      note: 'Additional business pages as configured',
    },
  ];

  const benefits: Array<{
    number: string;
    key: AboutConceptKey;
    title: string;
    detail: string;
  }> = [
    {
      number: '01',
      key: 'cleaner-countertop',
      title: 'A Cleaner Countertop',
      detail:
        'Replace multiple separate paper sheets and printed links with one organised acrylic stand.',
    },
    {
      number: '02',
      key: 'easy-access',
      title: 'Easy Customer Access',
      detail: 'Let visitors scan once using their standard smartphone camera.',
    },
    {
      number: '03',
      key: 'professional-presentation',
      title: 'Professional Presentation',
      detail: 'Give your counter a clean, modern, and premium appearance.',
    },
    {
      number: '04',
      key: 'multiple-connections',
      title: 'Multiple Connections in One Place',
      detail:
        'Make WhatsApp, UPI, Instagram, Google Business Profile, location, and contact information easier to access.',
    },
    {
      number: '05',
      key: 'review-assistance',
      title: 'Easy Updates as You Grow',
      detail:
        'Keep your active business channels organized cleanly through a single counter stand as your storefront grows.',
    },
  ];

  return (
    <div className="bg-[#FFFAFC] text-[#24212A]">
      {/* 1. ABOUT — Clean Soft Pink Editorial Introduction */}
      <section className="bg-[#FFF1F6] border-b border-[#F05A91]/20">
        <div className="h-[3px] w-full bg-[#F05A91]" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <Breadcrumbs items={[{ label: 'About' }]} />

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="mb-4">
                <BrandLogo variant="horizontal" size="sm" />
              </div>

              <h1 className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-display font-bold tracking-tight text-[#24212A]">
                About Click-Fast Technology
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-display font-semibold text-[#D83C79] leading-snug">
                One Smart Stand. Every Customer Connection.
              </p>

              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-14 rounded-full bg-[#D83C79]" />
                <span className="h-[3px] w-5 rounded-full bg-[#F4C84A]" />
              </div>

              <p className="mt-5 text-base sm:text-lg text-[#24212A]/85 leading-relaxed max-w-2xl">
                Click-Fast Technology creates premium acrylic dynamic QR stands that bring
                essential business connections together in one simple countertop scan.
              </p>
            </div>

            {/* Quiet Editorial Section Index */}
            <nav
              aria-label="About page sections"
              className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#F05A91]/25 pt-5 lg:pt-0 lg:pl-7"
            >
              <p className="text-xs font-semibold text-[#68636D] tracking-wide">
                On this page
              </p>
              <ol className="mt-3 space-y-2.5 text-sm font-medium">
                {[
                  { id: 'the-problem', num: '01', label: 'The Problem: Scattered Connections' },
                  { id: 'our-solution', num: '02', label: 'Our Solution: Smart Acrylic Stand' },
                  { id: 'why-choose-us', num: '03', label: 'Why Businesses Choose Us' },
                ].map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(section.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="group inline-flex items-center gap-2.5 text-[#24212A] hover:text-[#D83C79] transition-colors"
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-[#D83C79]">
                        {section.num}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {section.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM — Clean Asymmetric Editorial Split on Soft White */}
      <section
        id="the-problem"
        aria-labelledby="about-problem-heading"
        className="bg-[#FFFAFC] border-b border-[#F05A91]/18 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#D83C79] tracking-wide flex items-center gap-2">
                <span className="font-mono-tabular text-[#24212A]">01</span>
                <span aria-hidden="true">·</span>
                <span>The Problem</span>
              </p>

              <h2
                id="about-problem-heading"
                className="mt-2.5 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#24212A] leading-tight"
              >
                The Problem: <span className="text-[#D83C79]">Too Many Scattered Connections</span>
              </h2>

              <div className="mt-3.5 h-[2px] w-12 rounded-full bg-[#F05A91]" aria-hidden="true" />

              <p className="mt-4 text-sm sm:text-base text-[#68636D] leading-relaxed">
                Local shops, cafés, offices, and clinics often use separate payment printouts,
                handwritten social media handles, and verbal instructions to help customers find
                their business online. These scattered touchpoints create unnecessary clutter and
                make customer interactions less convenient.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {problemPoints.map((point) => (
                <article
                  key={point.key}
                  className="rounded-[var(--radius-card)] bg-white border border-[#F05A91]/20 p-5 sm:p-6 flex items-start gap-4 transition-colors duration-200 hover:border-[#D83C79]/45"
                >
                  <AboutConceptIcon concept={point.key} />
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-display font-bold text-[#24212A]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] text-[#68636D] leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SOLUTION — Light Pink Section with SVG Stand Hub & Authentic Brand Logos */}
      <section
        id="our-solution"
        aria-labelledby="about-solution-heading"
        className="bg-[#FFF1F6] border-b border-[#F05A91]/22 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#D83C79] tracking-wide flex items-center gap-2">
              <span className="font-mono-tabular text-[#24212A]">02</span>
              <span aria-hidden="true">·</span>
              <span>Our Solution</span>
            </p>

            <h2
              id="about-solution-heading"
              className="mt-2.5 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#24212A] leading-tight"
            >
              Our Solution: <span className="text-[#D83C79]">One Smart Acrylic QR Stand</span>
            </h2>

            <div className="mt-3.5 flex items-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-12 rounded-full bg-[#D83C79]" />
              <span className="h-[2px] w-4 rounded-full bg-[#F4C84A]" />
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#24212A]/80 leading-relaxed">
              Click-Fast Technology brings your important customer connections together behind one
              clean, premium acrylic QR stand. Customers scan once using their regular phone camera
              and can access the available business links in one convenient place.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* Left: Lightweight SVG Stand Connection Visual */}
            <div className="lg:col-span-5">
              <AboutSolutionStandDiagram />
            </div>

            {/* Right: Authentic Platform Logos & Available Connections Hub */}
            <div className="lg:col-span-7 rounded-[var(--radius-card)] bg-white border border-[#F05A91]/22 p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#F05A91]/15">
                <h3 className="text-base sm:text-lg font-display font-bold text-[#24212A]">
                  Connected Customer Touchpoints
                </h3>
                <span className="text-xs font-medium text-[#68636D]">
                  Configured per business setup
                </span>
              </div>

              <ul className="mt-2 divide-y divide-[#F05A91]/12 sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-1">
                {connectedOptions.map((item, idx) => {
                  const isFullSpan = idx === connectedOptions.length - 1;
                  return (
                    <li
                      key={item.platform}
                      className={`py-3.5 flex items-center gap-3.5 ${
                        isFullSpan
                          ? 'sm:col-span-2 sm:mt-1 sm:pt-4 sm:border-t sm:border-[#F05A91]/15'
                          : ''
                      }`}
                    >
                      <AboutPlatformLogo platform={item.platform} size="md" />
                      <div className="min-w-0">
                        <p className="text-sm sm:text-[15px] font-display font-bold text-[#24212A] leading-snug">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#68636D] mt-0.5 leading-snug">
                          {item.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-4 pt-3.5 border-t border-[#F05A91]/15 text-xs text-[#68636D] leading-relaxed">
                Each stand connects only to the links and platforms selected for your business
                profile—keeping the scan experience focused and relevant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY BUSINESSES CHOOSE US — Structured Editorial Benefits on Soft White */}
      <section
        id="why-choose-us"
        aria-labelledby="about-benefits-heading"
        className="bg-[#FFFAFC] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#D83C79] tracking-wide flex items-center gap-2">
              <span className="font-mono-tabular text-[#24212A]">03</span>
              <span aria-hidden="true">·</span>
              <span>Business Benefits</span>
            </p>

            <h2
              id="about-benefits-heading"
              className="mt-2.5 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#24212A] leading-tight"
            >
              Why Businesses Choose <span className="text-[#D83C79]">Click-Fast Technology</span>
            </h2>

            <div className="mt-3.5 h-[2px] w-12 rounded-full bg-[#F05A91]" aria-hidden="true" />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {benefits.map((benefit, idx) => {
              const isFeaturedLast = idx === benefits.length - 1;
              return (
                <article
                  key={benefit.key}
                  className={`rounded-[var(--radius-card)] border p-5 sm:p-6 transition-colors duration-200 ${
                    isFeaturedLast
                      ? 'md:col-span-2 bg-[#FFF1F6] border-[#F05A91]/30 hover:border-[#D83C79]/55'
                      : 'bg-white border-[#F05A91]/20 hover:border-[#D83C79]/45'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <AboutConceptIcon concept={benefit.key} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono-tabular text-xs font-bold text-[#D83C79]">
                          {benefit.number}
                        </span>
                        <h3 className="text-base sm:text-lg font-display font-bold text-[#24212A] leading-snug">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm sm:text-[15px] text-[#68636D] leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Clean Closing Action Strip */}
          <div className="mt-10 pt-7 border-t border-[#F05A91]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm sm:text-base font-display font-bold text-[#24212A]">
                Ready to simplify your countertop connections?
              </p>
              <p className="text-xs sm:text-sm text-[#68636D] mt-0.5">
                Explore available stand options or speak directly with our founder.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/founder"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[var(--radius-card)] text-sm font-semibold border border-[#F05A91]/30 bg-white text-[#24212A] hover:border-[#D83C79] hover:text-[#D83C79] transition-colors whitespace-nowrap shrink-0"
              >
                Meet the Founder
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


export function WhereItFitsPage() {
  const { data } = useSiteData();
  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/where-it-fits',
      'Where Does Click-Fast Fit Best? — Business Showcase | Click-Fast Technology',
      'One smart QR stand, designed for everyday customer connections across local stores, cafés, offices, clinics, salons, and boutiques.'
    )
  );

  return (
    <div className="bg-[#FFFAFC] text-[#24212A]">
      {/* Soft Pink Editorial Header */}
      <section className="bg-[#FFF1F6] border-b border-[#F05A91]/20">
        <div className="h-[3px] w-full bg-[#F05A91]" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Breadcrumbs items={[{ label: 'Where It Fits' }]} />

          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#D83C79] tracking-wide">
              Business Showcase
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-display font-bold tracking-tight text-[#24212A]">
              Where Does Click-Fast Fit Best?
            </h1>
            <div className="mt-3.5 flex items-center gap-2" aria-hidden="true">
              <span className="h-[3px] w-14 rounded-full bg-[#D83C79]" />
              <span className="h-[3px] w-5 rounded-full bg-[#F4C84A]" />
            </div>
            <p className="mt-4 text-base sm:text-lg text-[#24212A]/80 leading-relaxed max-w-2xl">
              One smart QR stand, designed for everyday customer connections across different local
              businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Six Visual Business Category Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <WhereItFitsShowcase />

        {/* Clean Closing CTA Banner */}
        <div className="mt-12 rounded-[var(--radius-card)] bg-[#24212A] text-white border border-[#F05A91]/25 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl font-display font-bold text-white">
              Want to configure a stand for your counter?
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Speak with Sam to choose the right links for your business type.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent whitespace-nowrap shrink-0"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-[var(--radius-card)] text-sm font-semibold border border-white/25 text-white hover:border-[#F4C84A] hover:text-[#F4C84A] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FounderPage() {
  const { data } = useSiteData();
  const { founder, contact } = data;

  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/founder',
      `Founder & CEO: ${founder.name} | Click-Fast Technology`,
      `Meet ${founder.name}, Founder & CEO of Click-Fast Technology. Call ${contact.phone} for practical smart QR stand solutions.`
    )
  );

  const isLocalAsset = founder.photoUrl.trim().startsWith('/assets/');
  const hasValidPhoto = isLocalAsset || isSafeHttpUrl(founder.photoUrl);
  const phoneDigits = extractPhoneDigits(contact.phone) || '917020136077';
  const phoneDisplay = contact.phone || '+91 7020136077';

  return (
    <div className="bg-[#F4FAF6] text-[#24212A]">
      {/* Dedicated Green-Themed Founder Section Header */}
      <section className="relative bg-[#EAF6EF] border-b border-[#16845B]/20">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-[linear-gradient(90deg,#105C43_0%,#16845B_65%,#25A172_100%)]"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <Breadcrumbs items={[{ label: 'Founder' }]} />

          <div className="mt-5 max-w-2xl border-l-4 border-[#16845B] pl-4 sm:pl-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#105C43]">
              Founder &amp; Leadership
            </p>
            <h1 className="mt-1.5 text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] font-display font-bold tracking-tight text-[#24212A]">
              Meet <span className="text-[#16845B]">{founder.name}</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#105C43]">
              {founder.role}
            </p>
          </div>
        </div>
      </section>

      {/* Balanced Two-Column Personal Introduction (Photo First on Mobile) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="bg-white border border-[#16845B]/20 rounded-[var(--radius-card)] p-5 sm:p-9 lg:p-10 shadow-[0_18px_42px_-30px_rgba(16,92,67,0.28)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Founder Photograph + Direct Contact Strip */}
            <div className="md:col-span-5 space-y-4">
              <div className="rounded-[var(--radius-card)] p-1.5 bg-[#EAF6EF] border-2 border-[#16845B]/50 shadow-[0_14px_30px_-22px_rgba(16,92,67,0.4)]">
                <div className="aspect-[3/4] rounded-[12px] overflow-hidden bg-[#F4FAF6] flex items-center justify-center">
                  {hasValidPhoto ? (
                    <img
                      src={founder.photoUrl}
                      alt={founder.photoAlt || `${founder.name}, ${founder.role}`}
                      width={1024}
                      height={1536}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-16 h-16 mx-auto rounded-full bg-white border border-[#16845B]/30 flex items-center justify-center text-[#16845B]">
                        <User className="w-8 h-8" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-xs font-semibold text-[#24212A]">
                        Founder Photograph
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Visible Founder Identity & Direct Call Interaction */}
              <div className="rounded-[var(--radius-card)] bg-[#F4FAF6] border border-[#16845B]/25 p-4 sm:p-5">
                <p className="text-sm font-display font-bold text-[#24212A]">
                  {founder.name} – <span className="text-[#16845B]">Founder &amp; CEO</span>
                </p>
                <p className="mt-0.5 text-xs text-[#24212A]/70">
                  Click-Fast Technology
                </p>

                <div className="mt-3.5 pt-3.5 border-t border-[#16845B]/15 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:+${phoneDigits}`}
                    className="inline-flex items-center gap-2 text-sm font-mono-tabular font-bold text-[#105C43] hover:text-[#16845B] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#16845B] shrink-0" aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </a>

                  <a
                    href={`tel:+${phoneDigits}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16845B] hover:bg-[#105C43] text-white text-xs font-semibold transition-colors shadow-[0_6px_16px_-8px_rgba(16,92,67,0.65)]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Introduction, Brand Philosophy, and Message to Customers */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#16845B]">
                  <span className="w-2 h-2 rounded-full bg-[#16845B]" aria-hidden="true" />
                  Personal Introduction
                </div>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#24212A] tracking-tight">
                  {founder.name}
                </h2>
                <p className="text-sm font-semibold text-[#105C43]">
                  {founder.role}
                </p>
                <div className="mt-3 h-0.5 w-16 rounded-full bg-[#16845B]" aria-hidden="true" />
                <p className="mt-4 text-sm sm:text-base text-[#24212A]/85 leading-relaxed">
                  {founder.shortIntroduction}
                </p>
              </div>

              {/* Brand Philosophy */}
              <div className="pt-6 border-t border-[#16845B]/15">
                <h3 className="text-sm sm:text-base font-display font-bold text-[#105C43] flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#16845B] shrink-0" aria-hidden="true" />
                  <span>Brand Philosophy</span>
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#24212A]/80 leading-relaxed">
                  {founder.brandPhilosophy}
                </p>
              </div>

              {/* Message to Customers */}
              <div className="rounded-[var(--radius-card)] bg-[#EAF6EF] border border-[#16845B]/25 border-l-4 border-l-[#16845B] p-5 sm:p-6">
                <h3 className="text-sm sm:text-base font-display font-bold text-[#105C43] flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#16845B] shrink-0" aria-hidden="true" />
                  <span>Message to Customers</span>
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#24212A] leading-relaxed">
                  {founder.messageToCustomers}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
