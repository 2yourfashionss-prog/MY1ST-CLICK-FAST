import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSeoConfig, usePageSeo } from '../hooks/usePageSeo';
import { PageHeader } from '../components/PageHeader';

export function FaqPage() {
  const { data } = useSiteData();
  const publishedFaqs = data.faqs.filter((f) => f.published);
  const [openId, setOpenId] = useState<string | null>(publishedFaqs[0]?.id ?? null);

  usePageSeo(
    resolveSeoConfig(
      data.seoByRoute,
      '/faq',
      'Frequently Asked Questions | Click-Fast Technology',
      'Clear answers about how Click-Fast Technology QR stands work, linked platforms, review assistance, and enquiries.'
    )
  );

  return (
    <div className="bg-[var(--clr-bg)]">
      <PageHeader
        breadcrumbs={[{ label: 'FAQ' }]}
        eyebrow="Questions & Answers"
        title="Frequently Asked Questions"
        description="Straightforward answers about how Click-Fast Technology acrylic QR stands work and how to enquire."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {publishedFaqs.length === 0 ? (
          <div className="cft-card p-8">
            <p className="text-sm text-[var(--clr-muted)]">No FAQ entries are published yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--clr-border)] bg-white border border-[var(--clr-border)] rounded-[var(--radius-card)] overflow-hidden">
            {publishedFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h2>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[var(--clr-bg)] transition-colors"
                    >
                      <span className="text-base font-display font-semibold text-[var(--clr-text)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[var(--clr-muted)] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[var(--clr-primary)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h2>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-6 pb-5 text-sm sm:text-base text-[var(--clr-muted)] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-10 bg-white border border-[var(--clr-border)] rounded-[var(--radius-card)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-medium text-[var(--clr-text)]">
            Have another question? Reach out directly to Sam.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold cft-btn-accent shrink-0">
            Contact Us
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
