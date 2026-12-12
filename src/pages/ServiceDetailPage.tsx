import { ArrowLeft, ArrowRight, Check, Layers, Phone } from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceBrandLogo } from '../components/ServiceBrandLogo';
import { getServiceDetail } from '../data/serviceDetails';
import { buildWhatsAppLink } from '../utils/formatters';

interface ServiceDetailPageProps {
  serviceId: string;
}

export function ServiceDetailPage({ serviceId }: ServiceDetailPageProps) {
  const { data } = useSiteData();
  const publishedServices = data.services.filter((s) => s.published);
  const service = publishedServices.find((s) => s.id === serviceId);

  usePageSeo({
    title: service
      ? `${service.name} | Services — Click-Fast Technology`
      : 'Service Not Found | Click-Fast Technology',
    metaDescription: service
      ? service.description
      : 'Explore smart QR stand and customer connectivity services from Click-Fast Technology.',
    noIndex: !service,
  });

  const whatsappUrl = buildWhatsAppLink(
    data.contact.whatsappNumber || data.contact.phone,
    service
      ? `Hello Sam, I would like to enquire about ${service.name} from Click-Fast Technology.`
      : 'Hello Sam, I would like to enquire about Click-Fast Technology services.'
  );

  if (!service) {
    return (
      <div className="bg-[var(--clr-bg)] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/25 p-8 sm:p-10 text-center shadow-[0_16px_36px_-26px_rgba(36,33,42,0.25)]">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--clr-red)]">
              Service Unavailable
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-[var(--clr-text)]">
              We couldn’t find that service
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[var(--clr-muted)]">
              This service link may have been moved or unpublished. Explore all active services below.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const detail = getServiceDetail(service);
  const otherServices = publishedServices.filter((s) => s.id !== service.id);

  return (
    <div className="bg-[var(--clr-bg)]">
      {/* Pink-Red Brand Accent Header */}
      <section className="relative bg-white border-b border-[#D9234B]/20 overflow-hidden">
        <div className="h-1.5 w-full cft-pink-red-gradient" aria-hidden="true" />
        <div className="bg-[linear-gradient(135deg,rgba(217,35,75,0.07)_0%,rgba(240,90,145,0.06)_55%,rgba(244,200,74,0.09)_100%)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Breadcrumbs
                items={[
                  { label: 'Services', to: '/services' },
                  { label: service.name },
                ]}
              />
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#D9234B]/25 text-[var(--clr-text)] hover:border-[var(--clr-red)] hover:text-[var(--clr-red-deep)] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Back to All Services
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className={detail.referenceMedia ? 'lg:col-span-7' : 'lg:col-span-9'}>
                <div className="flex items-center gap-4">
                  <ServiceBrandLogo iconKey={service.iconKey} size="lg" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--clr-red)]">
                      Click-Fast Service Details
                    </p>
                    <h1 className="mt-1 text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] font-display font-bold tracking-tight text-[var(--clr-text)]">
                      {service.name}
                    </h1>
                  </div>
                </div>

                {/* Visible Pink-Red Accent Rule */}
                <div className="mt-4 h-1 w-24 rounded-full cft-pink-red-gradient" aria-hidden="true" />

                <p className="mt-4 text-base sm:text-lg font-medium text-[var(--clr-text)]/90 leading-relaxed max-w-2xl">
                  {detail.tagline}
                </p>

                <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl bg-white/90 border border-[#D9234B]/20 px-4 py-3 text-xs sm:text-sm text-[var(--clr-text)] shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[var(--clr-accent)] ring-4 ring-[#F4C84A]/25 shrink-0 mt-1.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--clr-red-deep)]">Customer Benefit:</strong>{' '}
                    {detail.customerBenefit}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-accent"
                  >
                    Enquire About {service.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cft-btn-charcoal"
                    >
                      <Phone className="w-4 h-4 text-[var(--clr-accent)]" aria-hidden="true" />
                      WhatsApp {data.contact.contactPerson}
                    </a>
                  )}

                  {detail.extraAction && (
                    <Link
                      to={detail.extraAction.to}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[var(--radius-card)] text-sm font-semibold bg-white border border-[#D9234B]/30 text-[var(--clr-text)] hover:border-[var(--clr-red)] transition-colors"
                    >
                      {detail.extraAction.label}
                      <ArrowRight className="w-4 h-4 text-[var(--clr-red)]" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Matched Uploaded Reference Product Image (only when relevant to this service) */}
              {detail.referenceMedia && (
                <div className="lg:col-span-5">
                  <figure className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/20 p-5 shadow-[0_20px_42px_-26px_rgba(36,33,42,0.28)]">
                    <div className="rounded-xl bg-[linear-gradient(145deg,#FFF5F7_0%,#FAF8F4_100%)] p-4 sm:p-5 flex items-center justify-center">
                      <img
                        src={detail.referenceMedia.src}
                        alt={detail.referenceMedia.alt}
                        width={detail.referenceMedia.width}
                        height={detail.referenceMedia.height}
                        decoding="async"
                        className="w-full max-w-[260px] max-h-[300px] h-auto object-contain mx-auto drop-shadow-[0_14px_24px_rgba(36,33,42,0.16)]"
                      />
                    </div>
                    <figcaption className="mt-3 text-xs text-[var(--clr-muted)] text-center leading-relaxed">
                      {detail.referenceMedia.caption}
                    </figcaption>
                  </figure>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: What It Does, How It Works, Benefits & Use Cases */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* What It Does */}
        <div className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/18 border-l-4 border-l-[var(--clr-red)] p-6 sm:p-8 shadow-[0_12px_28px_-22px_rgba(36,33,42,0.22)]">
          <h2 className="text-lg sm:text-xl font-display font-bold text-[var(--clr-text)]">
            What This Service Does
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--clr-muted)] leading-relaxed max-w-4xl">
            {detail.overview}
          </p>
        </div>

        {/* How It Works — 3 Clear Steps */}
        <div>
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--clr-text)] inline-block pb-2 border-b-[3px] border-[var(--clr-red)]">
              How It Works
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {detail.howItWorks.map((step, index) => (
              <li
                key={step.title}
                className="rounded-[var(--radius-card)] bg-white border border-[#D9234B]/18 p-6 flex flex-col gap-3 shadow-[0_10px_24px_-20px_rgba(36,33,42,0.22)]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--clr-red-soft)] border border-[#D9234B]/25 text-[var(--clr-red-deep)] font-mono-tabular text-xs font-bold shrink-0">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-display font-bold text-[var(--clr-text)]">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-[var(--clr-muted)] leading-relaxed">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Key Benefits & Relevant Use Cases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[var(--radius-card)] bg-[#FFF8FA] border border-[#D9234B]/20 p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-display font-bold text-[var(--clr-text)] inline-block pb-1.5 border-b-2 border-[var(--clr-red)]">
              Key Benefits
            </h2>
            <ul className="mt-5 space-y-3">
              {detail.keyBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-[var(--clr-text)] leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-[var(--clr-accent)] text-[var(--clr-text)] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] bg-white border border-[var(--clr-border)] p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-display font-bold text-[var(--clr-text)] inline-block pb-1.5 border-b-2 border-[var(--clr-primary)]">
              Relevant Use Cases
            </h2>
            <ul className="mt-5 space-y-3">
              {detail.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-3 text-sm text-[var(--clr-muted)] leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[var(--clr-red)] shrink-0 mt-2" aria-hidden="true" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Explore Other Services */}
        {otherServices.length > 0 && (
          <div className="pt-6 border-t border-[var(--clr-border)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[var(--clr-red)]" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-display font-bold text-[var(--clr-text)]">
                  Explore Other Services
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs sm:text-sm font-semibold text-[var(--clr-red-deep)] hover:underline inline-flex items-center gap-1"
              >
                View All Services
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  to={`/services/${other.id}`}
                  className="group rounded-xl bg-white border border-[#D9234B]/18 p-3.5 flex items-center gap-3 hover:border-[var(--clr-red)] hover:bg-[#FFF8FA] transition-colors"
                >
                  <ServiceBrandLogo iconKey={other.iconKey} size="sm" />
                  <span className="text-xs sm:text-sm font-display font-semibold text-[var(--clr-text)] group-hover:text-[var(--clr-red-deep)] leading-snug line-clamp-2">
                    {other.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
