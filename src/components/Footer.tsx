import { MapPin, Phone } from 'lucide-react';
import { Link } from '../hooks/useRouter';
import { useSiteData } from '../context/SiteDataContext';
import { BrandLogo } from './BrandLogo';
import { extractPhoneDigits } from '../utils/formatters';

// Editable address placeholder — update manually as needed
const FOOTER_ADDRESS_PLACEHOLDER = '[ Sector 9 Kashi Nagar Sai Chowk Hinjawadi Pune 411057 ]';

export function Footer() {
  const { data } = useSiteData();
  const { contact } = data;
  const validPhoneDigits = extractPhoneDigits(contact.phone);

  return (
    <footer className="bg-[var(--clr-text)] text-[var(--clr-bg)] border-t border-white/10">
      <div className="h-1 cft-brand-gradient" aria-hidden="true" />
      <div className="bg-[linear-gradient(135deg,rgba(240,90,145,0.18)_0%,rgba(36,33,42,0.96)_58%,rgba(244,200,74,0.1)_100%)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Brand & Tagline */}
            <div className="flex flex-col gap-1">
              <Link to="/" className="inline-flex w-fit" aria-label="Click-Fast Technology Home">
                <BrandLogo variant="horizontal" size="sm" inverted />
              </Link>
              <p className="text-xs text-white/75 tracking-wide">
                One Scan. Every Connection.
              </p>
            </div>

            {/* Contact Number & Editable Address */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-5 text-xs text-white/80">
              <div className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[var(--clr-accent)] shrink-0" aria-hidden="true" />
                {validPhoneDigits ? (
                  <a
                    href={`tel:+${validPhoneDigits}`}
                    className="font-mono-tabular font-medium text-white hover:text-[var(--clr-accent)] transition-colors"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <span className="font-mono-tabular font-medium text-white">{contact.phone}</span>
                )}
              </div>

              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[var(--clr-accent)]/70" aria-hidden="true" />

              <div className="inline-flex items-start sm:items-center gap-1.5 text-white/75">
                <MapPin className="w-3.5 h-3.5 text-[var(--clr-accent)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="leading-snug">{FOOTER_ADDRESS_PLACEHOLDER}</span>
              </div>
            </div>
          </div>

          {/* Essential Policy Links */}
          <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-white/65">
            <nav aria-label="Resources and policy links" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link to="/knowledge" className="hover:text-[var(--clr-accent)] transition-colors">
                Knowledge Hub
              </Link>
              <span className="w-1 h-1 rounded-full bg-[var(--clr-accent)]/60" aria-hidden="true" />
              <a href="/llms.txt" className="hover:text-[var(--clr-accent)] transition-colors">
                llms.txt
              </a>
              <span className="w-1 h-1 rounded-full bg-[var(--clr-accent)]/60" aria-hidden="true" />
              <Link to="/privacy-policy" className="hover:text-[var(--clr-accent)] transition-colors">
                Privacy Policy
              </Link>
              <span className="w-1 h-1 rounded-full bg-[var(--clr-accent)]/60" aria-hidden="true" />
              <Link to="/terms-of-service" className="hover:text-[var(--clr-accent)] transition-colors">
                Terms &amp; Conditions
              </Link>
              <span className="w-1 h-1 rounded-full bg-[var(--clr-accent)]/60" aria-hidden="true" />
              <Link to="/refund-policy" className="hover:text-[var(--clr-accent)] transition-colors">
                Refund Policy
              </Link>
            </nav>

            <p className="text-white/55">
              © {new Date().getFullYear()} Click-Fast Technology
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
