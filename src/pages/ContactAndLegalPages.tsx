import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, MessageSquare, Phone } from 'lucide-react';
import { Link, useRouter } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { BrandLogo } from '../components/BrandLogo';
import { PageHeader } from '../components/PageHeader';
import {
  buildWhatsAppLink,
  extractEmailAddress,
  extractPhoneDigits,
  isSafeHttpUrl,
} from '../utils/formatters';

function isUnconfirmedPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function ContactPage() {
  const { data } = useSiteData();
  const { search } = useRouter();
  const { contact } = data;

  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/contact',
      `Contact ${contact.contactPerson} at Click-Fast Technology (${contact.phone})`,
      `Call or WhatsApp ${contact.contactPerson} at ${contact.phone} to enquire about Click-Fast Technology acrylic dynamic QR stands.`
    )
  );

  const selectedPackageParam = new URLSearchParams(search).get('package')?.trim() || '';

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(selectedPackageParam);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);

  useEffect(() => {
    if (selectedPackageParam) {
      setSelectedPackage(selectedPackageParam);
    }
  }, [selectedPackageParam]);

  const validEmail = extractEmailAddress(contact.email);
  const validPhoneDigits = extractPhoneDigits(contact.phone);

  const defaultWhatsappGreeting = selectedPackage
    ? `Hello Sam, I would like to enquire about the ${selectedPackage} from Click-Fast Technology.`
    : 'Hello Sam, I would like to enquire about Click-Fast Technology acrylic dynamic QR stands.';

  const directWhatsappUrl = buildWhatsAppLink(
    contact.whatsappNumber || contact.phone,
    preparedEnquiry || defaultWhatsappGreeting
  );

  const mailtoLink = validEmail
    ? `mailto:${validEmail}?subject=${encodeURIComponent(
        selectedPackage
          ? `Enquiry — ${selectedPackage} | Click-Fast Technology`
          : 'Enquiry — Click-Fast Technology Acrylic QR Stand'
      )}&body=${encodeURIComponent(preparedEnquiry || '')}`
    : null;

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to prepare your WhatsApp or copyable enquiry.');
      return;
    }
    setError('');
    const lines = [
      'Hello Sam — Click-Fast Technology Enquiry',
      `Name: ${name.trim()}`,
      businessName.trim() ? `Business: ${businessName.trim()}` : null,
      selectedPackage.trim() ? `Selected Package: ${selectedPackage.trim()}` : null,
      message.trim() ? `Details: ${message.trim()}` : null,
    ].filter(Boolean);
    setPreparedEnquiry(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setCopiedEnquiry(true);
      window.setTimeout(() => setCopiedEnquiry(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="bg-[var(--clr-bg)]">
      <PageHeader
        breadcrumbs={[{ label: 'Contact' }]}
        eyebrow="Direct Enquiry"
        title="Contact Click-Fast Technology"
        description={`Reach ${contact.contactPerson} directly by phone or WhatsApp to discuss acrylic dynamic QR stands for your local business.`}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Sam's Contact Information */}
          <div className="lg:col-span-5 bg-white border border-[var(--clr-border)] rounded-[var(--radius-card)] p-6 sm:p-8 space-y-6">
            <div>
              <div className="mb-3">
                <BrandLogo variant="horizontal" size="sm" />
              </div>
              <h2 className="text-lg font-display font-bold text-[var(--clr-text)]">
                Contact {contact.contactPerson}
              </h2>
              <p className="mt-1 text-xs text-[var(--clr-muted)]">
                Call or message directly on WhatsApp for quick enquiries.
              </p>
            </div>

            {/* Highlighted Phone + WhatsApp Card */}
            <div className="rounded-[var(--radius-card)] bg-[var(--clr-text)] text-white p-5 space-y-3.5">
              <p className="text-xs font-semibold text-[var(--clr-accent)]">
                Phone & WhatsApp ({contact.contactPerson})
              </p>
              <p className="text-xl font-mono-tabular font-bold flex items-center gap-2">
                <span aria-hidden="true">📞</span>
                {validPhoneDigits ? (
                  <a href={`tel:+${validPhoneDigits}`} className="hover:text-[var(--clr-accent)] underline underline-offset-4">
                    {contact.phone}
                  </a>
                ) : (
                  <span>{contact.phone}</span>
                )}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {validPhoneDigits && (
                  <a
                    href={`tel:+${validPhoneDigits}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-[var(--clr-text)]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Call Now
                  </a>
                )}
                {directWhatsappUrl && (
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cft-btn-accent"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold text-[var(--clr-muted)]">Service Focus Area</dt>
                <dd className="mt-1 text-[var(--clr-text)] font-medium">
                  {!isUnconfirmedPlaceholder(contact.streetAddress) ||
                  !isUnconfirmedPlaceholder(contact.cityStatePin) ? (
                    <>
                      {!isUnconfirmedPlaceholder(contact.streetAddress) && (
                        <>
                          {contact.streetAddress}
                          <br />
                        </>
                      )}
                      {!isUnconfirmedPlaceholder(contact.cityStatePin)
                        ? contact.cityStatePin
                        : 'Pune, Maharashtra, India'}
                    </>
                  ) : (
                    'Pune, Maharashtra, India'
                  )}
                </dd>
              </div>
              {validEmail && (
                <div>
                  <dt className="text-xs font-semibold text-[var(--clr-muted)]">Email Address</dt>
                  <dd className="mt-1 text-[var(--clr-text)] font-medium">
                    <a
                      href={`mailto:${validEmail}`}
                      className="underline underline-offset-4 hover:text-[var(--clr-primary)]"
                    >
                      {validEmail}
                    </a>
                  </dd>
                </div>
              )}
              {!isUnconfirmedPlaceholder(contact.businessHours) && (
                <div>
                  <dt className="text-xs font-semibold text-[var(--clr-muted)]">Business Hours</dt>
                  <dd className="mt-1 text-[var(--clr-text)]">{contact.businessHours}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-semibold text-[var(--clr-muted)]">
                  Order, Payment & Delivery Coordination
                </dt>
                <dd className="mt-1 text-xs text-[var(--clr-muted)] bg-[var(--clr-bg)] border border-[var(--clr-border)] rounded-lg px-3 py-2.5 leading-relaxed">
                  {!isUnconfirmedPlaceholder(contact.upiId) ? (
                    <span className="font-mono-tabular text-[var(--clr-text)]">{contact.upiId}</span>
                  ) : (
                    'Exact payment, stand design proof, and delivery details are shared directly by Sam via phone or WhatsApp (+91 7020136077) before order confirmation.'
                  )}
                </dd>
              </div>
            </dl>

            {(isSafeHttpUrl(contact.googleMapsUrl) ||
              isSafeHttpUrl(contact.instagramUrl) ||
              isSafeHttpUrl(contact.facebookUrl) ||
              isSafeHttpUrl(contact.youtubeUrl)) && (
              <div className="pt-4 border-t border-[var(--clr-border)] flex flex-wrap gap-3 text-xs font-semibold">
                {isSafeHttpUrl(contact.googleMapsUrl) && (
                  <a href={contact.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                    Google Maps <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(contact.instagramUrl) && (
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                    Instagram <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(contact.facebookUrl) && (
                  <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                    Facebook <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(contact.youtubeUrl) && (
                  <a href={contact.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--clr-text)] hover:text-[var(--clr-primary)] inline-flex items-center gap-1">
                    YouTube <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right: Quick WhatsApp Enquiry Builder */}
          <div className="lg:col-span-7 bg-white border border-[var(--clr-border)] rounded-[var(--radius-card)] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[var(--clr-text)] flex items-center gap-2">
              <span className="inline-block w-3.5 h-1 rounded-full bg-[var(--clr-primary)]" aria-hidden="true" />
              Direct WhatsApp Enquiry Helper
            </p>
            <h2 className="mt-2 text-xl font-display font-bold text-[var(--clr-text)]">
              Draft Your Enquiry Message for Sam
            </h2>
            <p className="mt-2 text-sm text-[var(--clr-muted)] leading-relaxed">
              Fill out your details below to open a pre-filled WhatsApp chat with Sam or copy your enquiry text in one tap.
            </p>

            <form onSubmit={handlePrepare} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-medium text-[var(--clr-text)] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[var(--clr-border)] bg-[var(--clr-bg)] px-3.5 py-2.5 text-sm text-[var(--clr-text)]"
                  />
                </div>
                <div>
                  <label htmlFor="c-biz" className="block text-sm font-medium text-[var(--clr-text)] mb-1.5">
                    Business Name (Optional)
                  </label>
                  <input
                    id="c-biz"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Storefront, café, or office name"
                    className="w-full rounded-xl border border-[var(--clr-border)] bg-[var(--clr-bg)] px-3.5 py-2.5 text-sm text-[var(--clr-text)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-pkg" className="block text-sm font-medium text-[var(--clr-text)] mb-1.5">
                  Package Interest (Optional)
                </label>
                <select
                  id="c-pkg"
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="w-full rounded-xl border border-[var(--clr-border)] bg-[var(--clr-bg)] px-3.5 py-2.5 text-sm text-[var(--clr-text)]"
                >
                  <option value="">Select a package (or leave blank)</option>
                  {data.pricing
                    .filter((p) => p.published)
                    .map((p) => {
                      const label = p.priceLabel.trim()
                        ? `${p.name} (${p.priceLabel.trim()})`
                        : p.name;
                      return (
                        <option key={p.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-sm font-medium text-[var(--clr-text)] mb-1.5">
                  Stand & Link Requirements (Optional)
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how many stands you need and which links you want (WhatsApp, UPI, Instagram, Google Profile, Website)..."
                  className="w-full rounded-xl border border-[var(--clr-border)] bg-[var(--clr-bg)] px-3.5 py-2.5 text-sm text-[var(--clr-text)]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#B42318]">
                  {error}
                </p>
              )}

              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent">
                Prepare Message
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {preparedEnquiry && (
              <div className="mt-6 rounded-[var(--radius-card)] bg-[var(--clr-bg)] border border-[var(--clr-border)] p-5 space-y-4">
                <p className="text-xs font-semibold text-[var(--clr-text)]">
                  Ready to send — choose WhatsApp, Email, or Copy:
                </p>
                <pre className="whitespace-pre-wrap text-xs text-[var(--clr-muted)] bg-white border border-[var(--clr-border)] rounded-xl p-3.5 font-sans">
                  {preparedEnquiry}
                </pre>
                <div className="flex flex-wrap gap-2.5">
                  {directWhatsappUrl && (
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cft-btn-accent"
                    >
                      Send via WhatsApp <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cft-btn-charcoal"
                  >
                    {copiedEnquiry ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                    {copiedEnquiry ? 'Copied' : 'Copy Text'}
                  </button>
                  {mailtoLink && (
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-card)] text-xs font-semibold border border-[var(--clr-border)] bg-white text-[var(--clr-text)]"
                    >
                      Open Email App
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

interface LegalPageProps {
  route: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

function LegalDocumentPage({ route, title, subtitle, sections }: LegalPageProps) {
  const { data } = useSiteData();
  usePageSeo(
    resolveSeoConfig(data.seoByRoute, route, `${title} | Click-Fast Technology`, subtitle)
  );

  return (
    <div className="bg-[var(--clr-bg)]">
      <PageHeader breadcrumbs={[{ label: title }]} eyebrow="Policy" title={title} description={subtitle} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-[var(--clr-border)] rounded-[var(--radius-card)] p-6 sm:p-10 space-y-7">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg font-display font-bold text-[var(--clr-text)]">{s.heading}</h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--clr-muted)] leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      route="/privacy-policy"
      title="Privacy Policy"
      subtitle="How Click-Fast Technology handles enquiry details on this static portfolio website."
      sections={[
        {
          heading: '1. No Background Tracking',
          body: 'This website does not run advertising trackers, analytics cookies, or background data collection scripts. Details you voluntarily share via phone, WhatsApp, or email are used only to respond to your enquiry.',
        },
        {
          heading: '2. Static Frontend Portfolio',
          body: 'This website runs purely as a static frontend presentation with no user accounts, admin portal, or backend database storing visitor inputs.',
        },
        {
          heading: '3. Third-Party Platforms',
          body: 'Links to WhatsApp, Google Business Profile, Instagram, YouTube, Facebook, or UPI apps open external services subject to their own privacy terms.',
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalDocumentPage
      route="/terms-of-service"
      title="Terms & Conditions"
      subtitle="General terms for using the Click-Fast Technology website and submitting enquiries."
      sections={[
        {
          heading: '1. Quotes & Confirmation',
          body: 'Pricing, stand customization details, and delivery arrangements are confirmed directly with Sam before any order is finalized.',
        },
        {
          heading: '2. Business Link Accuracy',
          body: 'Customers are responsible for providing accurate, authorized links (WhatsApp, UPI, Instagram, Google Business Profile, Website) for configuration on their acrylic QR stand.',
        },
        {
          heading: '3. Authentic Customer Feedback Policy',
          body: 'Click-Fast Technology supports voluntary, genuine customer feedback on official platforms such as Google Business Profile. Fabricated, misleading, or incentivized reviews are never endorsed.',
        },
      ]}
    />
  );
}

export function RefundPolicyPage() {
  return (
    <LegalDocumentPage
      route="/refund-policy"
      title="Refund Policy"
      subtitle="Cancellation and refund guidelines for custom acrylic dynamic QR stands."
      sections={[
        {
          heading: '1. Custom Stand Orders',
          body: 'Because each stand is configured for a specific business, confirm cancellation eligibility with Sam prior to production.',
        },
        {
          heading: '2. Damaged or Incorrect Delivery',
          body: 'If your acrylic stand arrives damaged or with an incorrect link configuration, contact Sam at +91 7020136077 promptly with photos so we can assist.',
        },
        {
          heading: '3. Refund Processing',
          body: 'Approved refunds or replacements are processed according to the timeline confirmed directly at order resolution.',
        },
      ]}
    />
  );
}

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found (404) | Click-Fast Technology',
    metaDescription: 'The page you requested could not be found on Click-Fast Technology.',
    noIndex: true,
  });

  return (
    <div className="bg-[var(--clr-bg)]">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="font-mono-tabular text-sm font-bold text-[var(--clr-primary)]">404</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-[var(--clr-text)]">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[var(--clr-muted)] max-w-md mx-auto">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent">
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-[var(--radius-card)] text-sm font-semibold border border-[var(--clr-border)] bg-white text-[var(--clr-text)]"
          >
            Explore Services
          </Link>
        </div>
      </section>
    </div>
  );
}
