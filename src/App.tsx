import { lazy, Suspense } from 'react';
import { SiteDataProvider } from './context/SiteDataContext';
import { RouterProvider, useRouter } from './hooks/useRouter';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutAndFounderPages').then((m) => ({ default: m.AboutPage }))
);
const FounderPage = lazy(() =>
  import('./pages/AboutAndFounderPages').then((m) => ({ default: m.FounderPage }))
);
const WhereItFitsPage = lazy(() =>
  import('./pages/AboutAndFounderPages').then((m) => ({ default: m.WhereItFitsPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/OfferingsPages').then((m) => ({ default: m.ServicesPage }))
);
const PricingPage = lazy(() =>
  import('./pages/OfferingsPages').then((m) => ({ default: m.PricingPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const FaqPage = lazy(() =>
  import('./pages/ContentPages').then((m) => ({ default: m.FaqPage }))
);
const KnowledgeHubPage = lazy(() =>
  import('./pages/KnowledgeHubPage').then((m) => ({ default: m.KnowledgeHubPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.TermsPage }))
);
const RefundPolicyPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.RefundPolicyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/ContactAndLegalPages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[55vh] flex items-center justify-center bg-[var(--clr-bg)] px-4"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-sm font-medium text-[var(--clr-muted)]">
        <span
          className="w-4 h-4 rounded-full border-2 border-[#F05A91]/30 border-t-[#D83C79] animate-spin"
          aria-hidden="true"
        />
        <span>Loading page...</span>
      </div>
    </div>
  );
}

function RouteRenderer() {
  const { pathname } = useRouter();

  let pageContent = <NotFoundPage />;

  if (pathname === '/') {
    pageContent = <HomePage />;
  } else if (pathname === '/about') {
    pageContent = <AboutPage />;
  } else if (pathname === '/services') {
    pageContent = <ServicesPage />;
  } else if (pathname.startsWith('/services/')) {
    const serviceId = decodeURIComponent(pathname.slice('/services/'.length));
    pageContent = <ServiceDetailPage serviceId={serviceId} />;
  } else if (pathname === '/pricing') {
    pageContent = <PricingPage />;
  } else if (pathname === '/where-it-fits') {
    pageContent = <WhereItFitsPage />;
  } else if (pathname === '/founder') {
    pageContent = <FounderPage />;
  } else if (pathname === '/faq') {
    pageContent = <FaqPage />;
  } else if (pathname === '/knowledge') {
    pageContent = <KnowledgeHubPage />;
  } else if (pathname === '/contact') {
    pageContent = <ContactPage />;
  } else if (pathname === '/privacy-policy') {
    pageContent = <PrivacyPolicyPage />;
  } else if (pathname === '/terms-of-service') {
    pageContent = <TermsPage />;
  } else if (pathname === '/refund-policy') {
    pageContent = <RefundPolicyPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--clr-bg)] text-[var(--clr-text)]">
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>{pageContent}</Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <RouterProvider>
        <RouteRenderer />
      </RouterProvider>
    </SiteDataProvider>
  );
}
