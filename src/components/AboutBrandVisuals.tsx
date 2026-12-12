import { useId } from 'react';

export type AboutPlatformKey =
  | 'whatsapp'
  | 'upi'
  | 'instagram'
  | 'google-profile'
  | 'location-map'
  | 'contact-details'
  | 'website-social';

export type AboutConceptKey =
  | 'cluttered-counters'
  | 'scattered-links'
  | 'extra-steps'
  | 'cleaner-countertop'
  | 'easy-access'
  | 'professional-presentation'
  | 'multiple-connections'
  | 'review-assistance';

/**
 * Authentic, recognizable inline SVG brand logos for the About page's
 * Solution showcase — crisp at every resolution with zero external image overhead.
 */
export function AboutPlatformLogo({
  platform,
  size = 'md',
}: {
  platform: AboutPlatformKey;
  size?: 'sm' | 'md';
}) {
  const uid = `apl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerClass = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const iconClass = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';

  const renderLogo = () => {
    switch (platform) {
      case 'whatsapp':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#25D366" />
            <path
              d="M20 9.6c-5.65 0-10.24 4.55-10.24 10.15 0 1.98.58 3.91 1.67 5.55l-1.1 4.02 4.14-1.08a10.27 10.27 0 0 0 5.53 1.61c5.65 0 10.24-4.55 10.24-10.15S25.65 9.6 20 9.6Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M16.95 14.95c-.26-.58-.53-.59-.78-.6h-.66c-.23 0-.6.08-.92.43-.31.34-1.2 1.17-1.2 2.86 0 1.68 1.23 3.31 1.4 3.54.17.23 2.38 3.8 5.87 5.17 2.9 1.14 3.49.91 4.12.85.63-.06 2.03-.83 2.31-1.63.29-.8.29-1.48.2-1.63-.08-.14-.31-.23-.66-.4-.34-.17-2.03-1-2.34-1.11-.31-.12-.54-.17-.77.17-.23.34-.88 1.11-1.08 1.34-.2.23-.4.26-.74.09-.34-.17-1.45-.53-2.76-1.7-1.02-.91-1.71-2.03-1.91-2.37-.2-.34-.02-.53.15-.7.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.75-1.86-1.05-2.55Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      case 'upi':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <g transform="translate(1.5, 11)">
              <path
                d="M2.6 3.5H5.5L4.1 11.4C3.9 12.6 4.4 13.3 5.7 13.3C7 13.3 7.8 12.6 8 11.4L9.4 3.5H12.3L10.8 11.7C10.3 14.5 8.3 15.8 5.3 15.8C2.3 15.8.8 14.5 1.3 11.7L2.6 3.5Z"
                fill="#4A4E57"
              />
              <path
                d="M14.2 3.5H20C22.4 3.5 23.6 4.8 23.2 7.1C22.8 9.5 21.1 10.9 18.6 10.9H15.8L15 15.5H12.1L14.2 3.5ZM16.2 8.6H18.4C19.5 8.6 20.1 8.1 20.3 7.1C20.5 6.2 20 5.7 19 5.7H16.7L16.2 8.6Z"
                fill="#4A4E57"
              />
              <path d="M25 3.5H27.9L25.8 15.5H22.9L25 3.5Z" fill="#4A4E57" />
              <path d="M29.4 3.3L33.2 9.5L27.5 15.7L29.4 3.3Z" fill="#EF7F1A" />
              <path d="M32.3 3.3L36.1 9.5L30.4 15.7L32.3 3.3Z" fill="#09814A" />
            </g>
          </svg>
        );

      case 'instagram':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <defs>
              <radialGradient id={`${uid}-ig`} cx="28%" cy="105%" r="125%">
                <stop offset="0%" stopColor="#FFDD55" />
                <stop offset="30%" stopColor="#FF543E" />
                <stop offset="65%" stopColor="#C837AB" />
                <stop offset="100%" stopColor="#5851DB" />
              </radialGradient>
            </defs>
            <rect x="4" y="4" width="32" height="32" rx="9" fill={`url(#${uid}-ig)`} />
            <rect
              x="10.2"
              y="10.2"
              width="19.6"
              height="19.6"
              rx="5.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.3"
            />
            <circle cx="20" cy="20" r="4.6" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
            <circle cx="25.4" cy="14.6" r="1.45" fill="#FFFFFF" />
          </svg>
        );

      case 'google-profile':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <path
              d="M8.5 17.5H31.5V30.5C31.5 31.88 30.38 33 29 33H11C9.62 33 8.5 31.88 8.5 30.5V17.5Z"
              fill="#4285F4"
            />
            <path
              d="M9.6 8.5H15.2L14 16.5C14 18.2 12.6 19.5 10.9 19.5C9.1 19.5 7.8 18 8 16.2L9.6 8.5Z"
              fill="#669DF6"
            />
            <path
              d="M15.2 8.5H20V16.5C20 18.2 18.7 19.5 17 19.5C15.3 19.5 14 18.2 14 16.5L15.2 8.5Z"
              fill="#1967D2"
            />
            <path
              d="M20 8.5H24.8L26 16.5C26 18.2 24.7 19.5 23 19.5C21.3 19.5 20 18.2 20 16.5V8.5Z"
              fill="#669DF6"
            />
            <path
              d="M24.8 8.5H30.4L32 16.2C32.2 18 30.9 19.5 29.1 19.5C27.4 19.5 26 18.2 26 16.5L24.8 8.5Z"
              fill="#1967D2"
            />
            <path
              d="M28.2 25.7H24.3V27.2H26.6C26.4 28.2 25.5 28.9 24.3 28.9C22.8 28.9 21.7 27.7 21.7 26.2C21.7 24.7 22.8 23.5 24.3 23.5C25 23.5 25.6 23.8 26.1 24.2L27.2 23.1C26.4 22.4 25.4 22 24.3 22C21.9 22 20 23.9 20 26.2C20 28.6 21.9 30.5 24.3 30.5C26.7 30.5 28.3 28.8 28.3 26.4C28.3 26.1 28.3 25.9 28.2 25.7Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      case 'location-map':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <defs>
              <clipPath id={`${uid}-pin`}>
                <path d="M20 5.5C13.65 5.5 8.5 10.65 8.5 17C8.5 24.7 18.2 33.4 19.45 34.45C19.77 34.72 20.23 34.72 20.55 34.45C21.8 33.4 31.5 24.7 31.5 17C31.5 10.65 26.35 5.5 20 5.5Z" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${uid}-pin)`}>
              <rect x="6" y="4" width="28" height="32" fill="#34A853" />
              <path d="M6 4H22L16 17L6 15Z" fill="#EA4335" />
              <path d="M21 4H34V18L20 17Z" fill="#4285F4" />
              <path d="M6 14.5L17.5 16.5L13 27L6 24Z" fill="#FBBC04" />
            </g>
            <circle cx="20" cy="16.8" r="4.6" fill="#FFFFFF" />
          </svg>
        );

      case 'contact-details':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <circle cx="20" cy="20" r="17.5" fill="#EFF5FF" />
            <path
              d="M14.2 10.8C13.4 10.8 12.6 11.1 12 11.7L10.6 13.1C9.5 14.2 9.2 15.9 9.8 17.4C11.9 22.8 17.2 28.1 22.6 30.2C24.1 30.8 25.8 30.5 26.9 29.4L28.3 28C29.3 27 29.3 25.4 28.3 24.4L25.8 21.9C24.9 21 23.5 20.9 22.5 21.7L21.1 22.8C19.3 21.8 18.2 20.7 17.2 18.9L18.3 17.5C19.1 16.5 19 15.1 18.1 14.2L15.6 11.7C15.2 11.1 14.7 10.8 14.2 10.8Z"
              fill="#0B66FF"
            />
            <path
              d="M23.5 11.8C26.1 12.4 28 14.4 28.6 17"
              fill="none"
              stroke="#0B66FF"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M22.8 15.1C24.1 15.4 25.1 16.4 25.4 17.7"
              fill="none"
              stroke="#0B66FF"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'website-social':
        return (
          <svg viewBox="0 0 40 40" className={iconClass} aria-hidden="true">
            <circle cx="20" cy="20" r="14" fill="#FFF1F6" stroke="#D83C79" strokeWidth="2.1" />
            <ellipse cx="20" cy="20" rx="6.4" ry="14" fill="none" stroke="#D83C79" strokeWidth="1.9" />
            <line x1="6.5" y1="20" x2="33.5" y2="20" stroke="#D83C79" strokeWidth="1.9" />
            <path d="M9.4 12.8H30.6" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M9.4 27.2H30.6" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="30.5" cy="10.5" r="4.2" fill="#F4C84A" stroke="#FFFFFF" strokeWidth="1.6" />
          </svg>
        );
    }
  };

  return (
    <span
      className={`${containerClass} rounded-full bg-white border border-[#F05A91]/28 flex items-center justify-center shrink-0 shadow-[0_4px_12px_-6px_rgba(216,60,121,0.32)]`}
    >
      {renderLogo()}
    </span>
  );
}

/**
 * Consistent, lightweight editorial vector icons for Problem & Why Choose Us
 * concepts using Deep Pink (#D83C79), Charcoal (#24212A), and selective Yellow (#F4C84A).
 */
export function AboutConceptIcon({ concept }: { concept: AboutConceptKey }) {
  const renderIcon = () => {
    switch (concept) {
      case 'cluttered-counters':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <rect
              x="4"
              y="8"
              width="12"
              height="14"
              rx="2.2"
              transform="rotate(-9 4 8)"
              stroke="#24212A"
              strokeWidth="1.75"
              fill="#FFFFFF"
            />
            <rect
              x="11"
              y="6"
              width="12"
              height="14"
              rx="2.2"
              transform="rotate(8 11 6)"
              stroke="#D83C79"
              strokeWidth="1.75"
              fill="#FFF1F6"
            />
            <line x1="13.5" y1="11.5" x2="19.5" y2="12.3" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="13" y1="15.2" x2="18.2" y2="15.9" stroke="#68636D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="21.5" cy="21" r="2.6" fill="#F4C84A" />
          </svg>
        );

      case 'scattered-links':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <circle cx="7" cy="8.5" r="3" stroke="#D83C79" strokeWidth="1.8" fill="#FFFFFF" />
            <circle cx="21" cy="7.5" r="3" stroke="#24212A" strokeWidth="1.8" fill="#FFFFFF" />
            <circle cx="19.5" cy="20.5" r="3" stroke="#D83C79" strokeWidth="1.8" fill="#FFFFFF" />
            <circle cx="7.5" cy="20" r="2.5" fill="#F4C84A" />
            <path d="M10.2 8.2L13 8" stroke="#68636D" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 2.4" />
            <path d="M15.8 18.8L12.2 17.5" stroke="#68636D" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 2.4" />
            <path d="M20.4 11.2L20 14.4" stroke="#68636D" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 2.4" />
          </svg>
        );

      case 'extra-steps':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <path
              d="M5 19.5H11V14.5H17V9.5H23"
              stroke="#D83C79"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.2 7L23.2 9.5L20.2 12"
              stroke="#D83C79"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="5.5" cy="19.5" r="2.2" fill="#24212A" />
            <circle cx="11" cy="14.5" r="2.2" fill="#F4C84A" />
            <circle cx="17" cy="9.5" r="2.2" fill="#24212A" />
          </svg>
        );

      case 'cleaner-countertop':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <rect x="8" y="4.5" width="12" height="16.5" rx="2.5" fill="#FFFFFF" stroke="#D83C79" strokeWidth="1.8" />
            <rect x="11.2" y="8" width="5.6" height="5.6" rx="1" stroke="#24212A" strokeWidth="1.5" />
            <rect x="13" y="9.8" width="2" height="2" fill="#D83C79" />
            <path d="M5.5 23.5H22.5" stroke="#24212A" strokeWidth="2" strokeLinecap="round" />
            <rect x="10.5" y="21" width="7" height="2.5" rx="1" fill="#F4C84A" />
          </svg>
        );

      case 'easy-access':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <path d="M5.5 10V7.5C5.5 6.4 6.4 5.5 7.5 5.5H10" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" />
            <path d="M18 5.5H20.5C21.6 5.5 22.5 6.4 22.5 7.5V10" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" />
            <path d="M22.5 18V20.5C22.5 21.6 21.6 22.5 20.5 22.5H18" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" />
            <path d="M10 22.5H7.5C6.4 22.5 5.5 21.6 5.5 20.5V18" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" />
            <rect x="9.8" y="9.8" width="8.4" height="8.4" rx="1.6" stroke="#24212A" strokeWidth="1.75" fill="#FFFFFF" />
            <circle cx="14" cy="14" r="2.1" fill="#F4C84A" />
          </svg>
        );

      case 'professional-presentation':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <rect x="5" y="6" width="18" height="16" rx="3" fill="#FFFFFF" stroke="#24212A" strokeWidth="1.8" />
            <path d="M5 10.5H23" stroke="#D83C79" strokeWidth="1.7" />
            <circle cx="8.5" cy="8.25" r="1.1" fill="#F4C84A" />
            <circle cx="11.8" cy="8.25" r="1.1" fill="#D83C79" />
            <path d="M9.5 16L12.5 18.8L18.8 13.4" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case 'multiple-connections':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="3.4" fill="#F4C84A" stroke="#24212A" strokeWidth="1.6" />
            <circle cx="6.5" cy="7.5" r="2.3" stroke="#D83C79" strokeWidth="1.7" fill="#FFFFFF" />
            <circle cx="21.5" cy="7.5" r="2.3" stroke="#D83C79" strokeWidth="1.7" fill="#FFFFFF" />
            <circle cx="6.5" cy="20.5" r="2.3" stroke="#D83C79" strokeWidth="1.7" fill="#FFFFFF" />
            <circle cx="21.5" cy="20.5" r="2.3" stroke="#D83C79" strokeWidth="1.7" fill="#FFFFFF" />
            <path d="M8.5 9.2L11.5 11.8" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M19.5 9.2L16.5 11.8" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M8.5 18.8L11.5 16.2" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M19.5 18.8L16.5 16.2" stroke="#D83C79" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );

      case 'review-assistance':
        return (
          <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
            <path
              d="M5.5 7.5C5.5 6.4 6.4 5.5 7.5 5.5H20.5C21.6 5.5 22.5 6.4 22.5 7.5V17.5C22.5 18.6 21.6 19.5 20.5 19.5H12.5L8.2 22.8V19.5H7.5C6.4 19.5 5.5 18.6 5.5 17.5V7.5Z"
              fill="#FFFFFF"
              stroke="#24212A"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M14 8.6L15.1 10.9L17.6 11.25L15.8 13L16.2 15.5L14 14.3L11.8 15.5L12.2 13L10.4 11.25L12.9 10.9L14 8.6Z"
              fill="#F4C84A"
              stroke="#D83C79"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <span className="w-11 h-11 rounded-xl bg-[#FFF1F6] border border-[#F05A91]/25 flex items-center justify-center shrink-0">
      {renderIcon()}
    </span>
  );
}

/**
 * Lightweight inline SVG architectural illustration of one Click-Fast acrylic
 * QR stand branching via subtle pink lines and warm yellow connection nodes
 * into a business's customer touchpoints.
 */
export function AboutSolutionStandDiagram() {
  const uid = `asd-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="rounded-[var(--radius-card)] bg-white border border-[#F05A91]/22 p-5 sm:p-6">
      <div className="pb-4 border-b border-[#F05A91]/15">
        <p className="text-xs font-semibold text-[#D83C79]">Single Countertop Hub</p>
        <p className="text-sm font-display font-bold text-[#24212A] mt-0.5">
          One Scan · Regular Phone Camera
        </p>
      </div>

      <svg
        viewBox="0 0 360 250"
        className="w-full h-auto block mt-4"
        role="img"
        aria-label="Illustration showing one Click-Fast Technology acrylic QR stand connecting outward to customer platforms via pink connection lines"
      >
        <defs>
          <linearGradient id={`${uid}-accent`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D83C79" />
            <stop offset="100%" stopColor="#F05A91" />
          </linearGradient>
          <linearGradient id={`${uid}-line`} x1="180" y1="158" x2="180" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D83C79" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F05A91" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Soft architectural backdrop frame */}
        <rect x="12" y="10" width="336" height="162" rx="14" fill="#FFFAFC" stroke="#F05A91" strokeOpacity="0.16" />

        {/* Subtle countertop baseline */}
        <line x1="66" y1="154" x2="294" y2="154" stroke="#24212A" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" />

        {/* Acrylic QR Stand silhouette */}
        <g transform="translate(122, 22)">
          {/* Stand outer acrylic shell */}
          <rect x="0" y="0" width="116" height="126" rx="14" fill="#FFFFFF" stroke="#24212A" strokeWidth="2" />
          {/* Top pink brand trim */}
          <path d="M14 2H102C108.6 2 114 7.4 114 14V18H2V14C2 7.4 7.4 2 14 2Z" fill={`url(#${uid}-accent)`} />
          {/* Small yellow indicator mark on top trim */}
          <circle cx="101" cy="10" r="2.6" fill="#F4C84A" />
          <rect x="14" y="8" width="44" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.92" />

          {/* Clean QR code center area */}
          <rect x="26" y="29" width="64" height="64" rx="8" fill="#FFF1F6" stroke="#F05A91" strokeOpacity="0.35" strokeWidth="1.2" />
          {/* Precision QR finder blocks */}
          <rect x="33" y="36" width="16" height="16" rx="2.5" fill="none" stroke="#24212A" strokeWidth="2.4" />
          <rect x="38" y="41" width="6" height="6" rx="1" fill="#24212A" />

          <rect x="67" y="36" width="16" height="16" rx="2.5" fill="none" stroke="#24212A" strokeWidth="2.4" />
          <rect x="72" y="41" width="6" height="6" rx="1" fill="#D83C79" />

          <rect x="33" y="70" width="16" height="16" rx="2.5" fill="none" stroke="#24212A" strokeWidth="2.4" />
          <rect x="38" y="75" width="6" height="6" rx="1" fill="#24212A" />

          {/* Interior QR data pattern */}
          <rect x="55" y="38" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="55" y="47" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="55" y="57" width="6" height="6" rx="1.2" fill="#D83C79" />
          <rect x="35" y="58" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="44" y="58" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="66" y="58" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="76" y="58" width="5" height="5" rx="1" fill="#24212A" />
          <rect x="55" y="70" width="6" height="6" rx="1" fill="#24212A" />
          <rect x="66" y="70" width="6" height="6" rx="1" fill="#F4C84A" />
          <rect x="76" y="70" width="6" height="6" rx="1" fill="#24212A" />
          <rect x="66" y="80" width="16" height="5.5" rx="1.2" fill="#24212A" />

          {/* Stand bottom label bar */}
          <rect x="24" y="103" width="68" height="12" rx="6" fill="#24212A" />
          <text
            x="58"
            y="111.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="0.5"
          >
            CLICK-FAST
          </text>

          {/* Acrylic weighted base */}
          <path d="M-8 126H124L118 134H-2L-8 126Z" fill="#24212A" />
          <rect x="32" y="128.5" width="52" height="2.8" rx="1.4" fill="#F4C84A" />
        </g>

        {/* Subtle pink connection lines branching down to available customer platforms */}
        <path d="M180 156V182" stroke="#D83C79" strokeWidth="2" strokeLinecap="round" />
        <path d="M180 182C180 198 52 188 52 216" fill="none" stroke={`url(#${uid}-line)`} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M180 182C180 198 116 192 116 216" fill="none" stroke={`url(#${uid}-line)`} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M180 182V216" fill="none" stroke={`url(#${uid}-line)`} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M180 182C180 198 244 192 244 216" fill="none" stroke={`url(#${uid}-line)`} strokeWidth="1.75" strokeLinecap="round" />
        <path d="M180 182C180 198 308 188 308 216" fill="none" stroke={`url(#${uid}-line)`} strokeWidth="1.75" strokeLinecap="round" />

        {/* Central warm yellow hub connection point */}
        <circle cx="180" cy="182" r="8" fill="#F4C84A" fillOpacity="0.28" />
        <circle cx="180" cy="182" r="4.2" fill="#F4C84A" stroke="#D83C79" strokeWidth="1.5" />

        {/* Destination endpoint nodes */}
        {[52, 116, 180, 244, 308].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 218)`}>
            <circle cx="0" cy="0" r="4.2" fill="#FFF1F6" stroke="#D83C79" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="1.8" fill="#F4C84A" />
          </g>
        ))}

        {/* Clean concise destination labels */}
        <text x="52" y="238" textAnchor="middle" fill="#68636D" fontSize="9.5" fontWeight="600">
          Chat
        </text>
        <text x="116" y="238" textAnchor="middle" fill="#68636D" fontSize="9.5" fontWeight="600">
          Payments
        </text>
        <text x="180" y="238" textAnchor="middle" fill="#68636D" fontSize="9.5" fontWeight="600">
          Social
        </text>
        <text x="244" y="238" textAnchor="middle" fill="#68636D" fontSize="9.5" fontWeight="600">
          Google
        </text>
        <text x="308" y="238" textAnchor="middle" fill="#68636D" fontSize="9.5" fontWeight="600">
          Contact
        </text>
      </svg>

      <p className="mt-3 text-xs text-[#68636D] leading-relaxed text-center">
        Customers scan once on any smartphone camera to open your available business connections.
      </p>
    </div>
  );
}
