import { BookOpen, ExternalLink, FileText, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { extractPhoneDigits } from '../utils/formatters';

interface KnowledgeGuideEntry {
  number: string;
  title: string;
  category: string;
  summary: string;
  href: string;
}

const KNOWLEDGE_GUIDES: KnowledgeGuideEntry[] = [
  {
    number: '01',
    title: 'QR Code Complete Guide',
    category: 'QR Code Fundamentals',
    summary:
      'How ISO 18004 QR codes store data, smartphone scanning, error correction, print contrast, direct UPI QR vs. business landing page QR, and counter placement.',
    href: '/knowledge/what-is-a-qr-code.md',
  },
  {
    number: '02',
    title: 'Dynamic QR Code Guide',
    category: 'QR Code Technology',
    summary:
      'How redirect-based dynamic QR codes work, static vs. dynamic differences, updating destination links, privacy, and verifying link ownership before printing.',
    href: '/knowledge/dynamic-qr-code-guide.md',
  },
  {
    number: '03',
    title: 'Digital Business Identity Guide',
    category: 'Brand & Digital Identity',
    summary:
      'Building consistent branding and verified details across Google Business Profile, WhatsApp Business, Instagram, Maps, UPI, and countertop QR stands.',
    href: '/knowledge/digital-business-identity.md',
  },
  {
    number: '04',
    title: 'Google Business Profile Complete Guide',
    category: 'Local Search & Maps',
    summary:
      'Step-by-step setup, categories, verification methods, genuine customer reviews, profile maintenance, and avoiding common suspension triggers.',
    href: '/knowledge/google-business-profile-guide.md',
  },
  {
    number: '05',
    title: 'Instagram Growth Guide for Local Businesses',
    category: 'Social Media & Content',
    summary:
      'Business profile setup, local bio optimization, content pillars, Reels storytelling, location tags, Insights, and a realistic 30-day organic content plan.',
    href: '/knowledge/instagram-growth-for-local-businesses.md',
  },
  {
    number: '06',
    title: 'WhatsApp Business for Small Businesses',
    category: 'Customer Communication',
    summary:
      'WhatsApp Business vs. regular WhatsApp, profile setup, Catalogue, Greeting/Away messages, Quick Replies, customer consent, and QR-to-WhatsApp linking.',
    href: '/knowledge/whatsapp-business-guide.md',
  },
  {
    number: '07',
    title: 'Local Business Digital Marketing Guide',
    category: 'Local Digital Marketing',
    summary:
      'Beginner-to-advanced roadmap for Pune and Indian local businesses covering local SEO, Google Maps, Instagram, WhatsApp, offline-to-online QR journeys, and enquiry tracking.',
    href: '/knowledge/local-business-digital-marketing.md',
  },
  {
    number: '08',
    title: 'How to Create a Business QR Code',
    category: 'Practical Implementation',
    summary:
      'Step-by-step workflow comparing simple single-link QRs with multi-link business QR hubs, verifying links, multi-phone testing, and counter placement.',
    href: '/knowledge/how-to-create-business-qr-code.md',
  },
  {
    number: '09',
    title: 'QR Stand Printing and Design Guide',
    category: 'Print & Counter Quality',
    summary:
      'Print readability factors, quiet zones, high-contrast palettes, acrylic stands vs. stickers, glare prevention, print resolution, and pre-print checks.',
    href: '/knowledge/qr-stand-printing-guide.md',
  },
  {
    number: '10',
    title: 'Digital Transformation for Small Businesses',
    category: 'Small Business Modernization',
    summary:
      'Moving local Indian shops, cafés, clinics, salons, and startups from fragile paper slips to practical, affordable digital customer touchpoints.',
    href: '/knowledge/digital-transformation-small-business.md',
  },
  {
    number: '11',
    title: 'Digital Visiting Cards and Business Landing Pages',
    category: 'Mobile Business Hubs',
    summary:
      'Comparing printed vs. digital visiting cards, structuring click-to-call, WhatsApp, Google Maps, and social links, and mobile-first QR sharing.',
    href: '/knowledge/digital-visiting-card-guide.md',
  },
  {
    number: '12',
    title: 'Pune Local Business Digital Presence Guide',
    category: 'Pune Regional Guide',
    summary:
      'Category-by-category digital presence and counter connectivity guide for shops, cafés, restaurants, salons, clinics, offices, boutiques, showrooms, and startups in Pune.',
    href: '/knowledge/pune-local-business-digital-guide.md',
  },
];

const CORE_FILES = [
  {
    title: 'llms.txt — AI Overview',
    href: '/llms.txt',
    description:
      'Primary UTF-8 Markdown summary of Click-Fast Technology identity, 10 service areas, contact details, and public links.',
  },
  {
    title: 'llms-full.txt — Master Knowledge Document',
    href: '/llms-full.txt',
    description:
      'Complete consolidated business and educational reference for AI assistants, search engines, and researchers.',
  },
  {
    title: 'Knowledge Library Index (Markdown)',
    href: '/knowledge/index.md',
    description:
      'Machine- and human-readable Markdown directory of every educational guide, category, URL, and cross-link.',
  },
  {
    title: 'Complete FAQ Knowledge Base (45 Q&As)',
    href: '/knowledge/faq.md',
    description:
      '45 practical questions and answers across Click-Fast Technology, QR technology, Google Business Profile, Instagram, printing, and Pune businesses.',
  },
];

export function KnowledgeHubPage() {
  const { data } = useSiteData();
  const { contact } = data;
  const phoneDigits = extractPhoneDigits(contact.phone);

  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/knowledge',
      'Knowledge Hub & AI Documentation | Click-Fast Technology',
      'Free educational guides on QR codes, dynamic QR stands, Google Business Profile, WhatsApp Business, Instagram, and local digital presence in Pune and India.'
    )
  );

  return (
    <div className="bg-[var(--clr-bg)]">
      <PageHeader
        breadcrumbs={[{ label: 'Knowledge Hub' }]}
        eyebrow="Open Educational Library"
        title="Click-Fast Technology Knowledge Hub"
        description="Practical, publicly accessible guides on QR codes, dynamic QR stands, digital business identity, Google Business Profile, WhatsApp Business, and local connectivity for businesses in Pune and India."
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Core Machine-Readable & Master Documentation Files */}
        <div>
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--clr-text)]">
              Core Reference &amp; AI-Readable Files
            </h2>
            <p className="mt-1.5 text-sm text-[var(--clr-muted)] leading-relaxed">
              Served directly as lightweight UTF-8 Markdown and plain-text documents without requiring login or JavaScript.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {CORE_FILES.map((file) => (
              <a
                key={file.href}
                href={file.href}
                className="cft-card p-5 flex items-start justify-between gap-4 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-display font-bold text-[var(--clr-text)] group-hover:text-[var(--clr-primary)] transition-colors">
                    <FileText className="w-4 h-4 text-[var(--clr-primary)] shrink-0" aria-hidden="true" />
                    <span>{file.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--clr-muted)] leading-relaxed">
                    {file.description}
                  </p>
                  <p className="text-xs font-mono-tabular text-[var(--clr-muted)]/85 pt-0.5">
                    {file.href}
                  </p>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[var(--clr-muted)] group-hover:text-[var(--clr-primary)] shrink-0 mt-0.5 transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* 12 Educational Knowledge Guides */}
        <div className="pt-8 border-t border-[var(--clr-border)]">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--clr-text)]">
              Educational Guides (12 Complete Articles)
            </h2>
            <p className="mt-1.5 text-sm text-[var(--clr-muted)] leading-relaxed">
              Step-by-step local business handbooks covering QR codes, dynamic setups, printing quality, Google Business Profile, WhatsApp Business, Instagram, and Pune local presence.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {KNOWLEDGE_GUIDES.map((guide) => (
              <article
                key={guide.href}
                className="cft-card p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[var(--clr-muted)] font-medium">
                    <span className="font-mono-tabular font-semibold text-[var(--clr-primary)]">
                      {guide.number}.
                    </span>{' '}
                    {guide.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-display font-bold text-[var(--clr-text)] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--clr-muted)] leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--clr-border)] flex items-center justify-between gap-2">
                  <a
                    href={guide.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--clr-text)] hover:text-[var(--clr-primary)] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Read Guide (Markdown)
                  </a>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--clr-muted)] shrink-0" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Direct Verified Contact Strip */}
        <div className="rounded-[var(--radius-card)] bg-white border border-[var(--clr-border)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-display font-bold text-[var(--clr-text)]">
              Questions About Acrylic Dynamic QR Stands for Your Business?
            </h2>
            <p className="text-sm text-[var(--clr-muted)]">
              Speak directly with {contact.contactPerson}, Founder &amp; CEO of Click-Fast Technology (Pune, Maharashtra, India).
            </p>
          </div>
          {phoneDigits && (
            <a
              href={`tel:+${phoneDigits}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cft-btn-accent"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular">{contact.phone}</span>
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
