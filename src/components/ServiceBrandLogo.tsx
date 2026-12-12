import { useId } from 'react';
import { ServiceItem } from '../types/site';

interface ServiceBrandLogoProps {
  iconKey: ServiceItem['iconKey'];
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Authentic, recognizable vector brand logos and crisp domain SVG icons
 * for Click-Fast Technology services — replacing generic yellow icons.
 */
export function ServiceBrandLogo({ iconKey, size = 'md' }: ServiceBrandLogoProps) {
  const uid = `sbl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const boxSize =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12';
  const svgSize =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';

  const renderGraphic = () => {
    switch (iconKey) {
      case 'whatsapp':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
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
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            <g transform="translate(2, 11)">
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

      case 'google':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            <path d="M8.5 17.5H31.5V30.5C31.5 31.88 30.38 33 29 33H11C9.62 33 8.5 31.88 8.5 30.5V17.5Z" fill="#4285F4" />
            <path d="M9.6 8.5H15.2L14 16.5C14 18.2 12.6 19.5 10.9 19.5C9.1 19.5 7.8 18 8 16.2L9.6 8.5Z" fill="#669DF6" />
            <path d="M15.2 8.5H20V16.5C20 18.2 18.7 19.5 17 19.5C15.3 19.5 14 18.2 14 16.5L15.2 8.5Z" fill="#1967D2" />
            <path d="M20 8.5H24.8L26 16.5C26 18.2 24.7 19.5 23 19.5C21.3 19.5 20 18.2 20 16.5V8.5Z" fill="#669DF6" />
            <path d="M24.8 8.5H30.4L32 16.2C32.2 18 30.9 19.5 29.1 19.5C27.4 19.5 26 18.2 26 16.5L24.8 8.5Z" fill="#1967D2" />
            <path
              d="M28.2 25.7H24.3V27.2H26.6C26.4 28.2 25.5 28.9 24.3 28.9C22.8 28.9 21.7 27.7 21.7 26.2C21.7 24.7 22.8 23.5 24.3 23.5C25 23.5 25.6 23.8 26.1 24.2L27.2 23.1C26.4 22.4 25.4 22 24.3 22C21.9 22 20 23.9 20 26.2C20 28.6 21.9 30.5 24.3 30.5C26.7 30.5 28.3 28.8 28.3 26.4C28.3 26.1 28.3 25.9 28.2 25.7Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      case 'map':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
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

      case 'instagram':
      case 'video':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            <defs>
              <radialGradient id={`${uid}-ig`} cx="28%" cy="105%" r="125%">
                <stop offset="0%" stopColor="#FFDD55" />
                <stop offset="30%" stopColor="#FF543E" />
                <stop offset="65%" stopColor="#C837AB" />
                <stop offset="100%" stopColor="#5851DB" />
              </radialGradient>
            </defs>
            {/* Primary Instagram brand emblem */}
            <rect x="4" y="6" width="24" height="24" rx="7" fill={`url(#${uid}-ig)`} />
            <rect x="8.6" y="10.6" width="14.8" height="14.8" rx="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
            <circle cx="16" cy="18" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
            <circle cx="20.1" cy="13.9" r="1.1" fill="#FFFFFF" />
            {/* Secondary Facebook / Web social badge */}
            <circle cx="29" cy="27.5" r="8.2" fill="#1877F2" stroke="#FFFFFF" strokeWidth="1.8" />
            <path
              d="M30.3 33.4V28.3H32L32.3 26.3H30.3V25.1C30.3 24.5 30.5 24.1 31.3 24.1H32.4V22.3C32.2 22.3 31.5 22.2 30.7 22.2C29 22.2 27.9 23.2 27.9 25V26.3H26.2V28.3H27.9V33.4H30.3Z"
              fill="#FFFFFF"
            />
          </svg>
        );

      case 'review':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            {/* Crisp Google-style 4-color G top badge + warm gold review star */}
            <path
              d="M27.6 15.8c0-.5-.04-1-.12-1.45H19.5v2.9h4.6c-.2 1.05-.8 1.94-1.7 2.53v2.1h2.75c1.6-1.48 2.45-3.66 2.45-6.08Z"
              fill="#4285F4"
            />
            <path
              d="M19.5 24c2.28 0 4.2-.75 5.6-2.04l-2.75-2.1c-.76.5-1.73.8-2.85.8-2.2 0-4.05-1.48-4.72-3.48h-2.83v2.17A8.46 8.46 0 0 0 19.5 24Z"
              fill="#34A853"
            />
            <path
              d="M14.78 17.18a5.04 5.04 0 0 1 0-3.24v-2.17h-2.83a8.45 8.45 0 0 0 0 7.58l2.83-2.17Z"
              fill="#FBBC05"
            />
            <path
              d="M19.5 10.46c1.24 0 2.36.43 3.24 1.26l2.43-2.43A8.44 8.44 0 0 0 11.95 11.77l2.83 2.17c.67-2 2.52-3.48 4.72-3.48Z"
              fill="#EA4335"
            />
            {/* Three clean gold review stars below */}
            <path d="M12.5 27.6l.9 1.85 2.05.3-1.48 1.44.35 2.04-1.82-.96-1.82.96.35-2.04-1.48-1.44 2.05-.3.9-1.85Z" fill="#F4B400" />
            <path d="M20 26.6l1.05 2.12 2.35.34-1.7 1.66.4 2.34L20 31.95l-2.1 1.11.4-2.34-1.7-1.66 2.35-.34L20 26.6Z" fill="#F4B400" />
            <path d="M27.5 27.6l.9 1.85 2.05.3-1.48 1.44.35 2.04-1.82-.96-1.82.96.35-2.04-1.48-1.44 2.05-.3.9-1.85Z" fill="#F4B400" />
          </svg>
        );

      case 'qr':
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-qr`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D9234B" />
                <stop offset="65%" stopColor="#F05A91" />
                <stop offset="100%" stopColor="#F4C84A" />
              </linearGradient>
            </defs>
            {/* Scan corner frame */}
            <path d="M6 12V8.5C6 7.12 7.12 6 8.5 6H12" fill="none" stroke={`url(#${uid}-qr)`} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M28 6H31.5C32.88 6 34 7.12 34 8.5V12" fill="none" stroke={`url(#${uid}-qr)`} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M34 28V31.5C34 32.88 32.88 34 31.5 34H28" fill="none" stroke={`url(#${uid}-qr)`} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M12 34H8.5C7.12 34 6 32.88 6 31.5V28" fill="none" stroke={`url(#${uid}-qr)`} strokeWidth="2.4" strokeLinecap="round" />
            {/* Precision QR finder blocks */}
            <rect x="10.5" y="10.5" width="7.5" height="7.5" rx="1.6" fill="none" stroke="#24212A" strokeWidth="2" />
            <rect x="13" y="13" width="2.5" height="2.5" rx="0.5" fill="#24212A" />
            <rect x="22" y="10.5" width="7.5" height="7.5" rx="1.6" fill="none" stroke="#24212A" strokeWidth="2" />
            <rect x="24.5" y="13" width="2.5" height="2.5" rx="0.5" fill="#D9234B" />
            <rect x="10.5" y="22" width="7.5" height="7.5" rx="1.6" fill="none" stroke="#24212A" strokeWidth="2" />
            <rect x="13" y="24.5" width="2.5" height="2.5" rx="0.5" fill="#24212A" />
            <rect x="22" y="22" width="3.2" height="3.2" rx="0.7" fill="#24212A" />
            <rect x="26.5" y="22" width="3.2" height="3.2" rx="0.7" fill="#F4C84A" />
            <rect x="22" y="26.5" width="7.7" height="3.2" rx="0.7" fill="#24212A" />
          </svg>
        );

      case 'custom':
      default:
        return (
          <svg viewBox="0 0 40 40" className={svgSize} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-cust`} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D9234B" />
                <stop offset="55%" stopColor="#F05A91" />
                <stop offset="100%" stopColor="#F4C84A" />
              </linearGradient>
            </defs>
            {/* Branded custom layout tile & slider precision controls */}
            <rect x="6" y="7" width="28" height="26" rx="6" fill="#24212A" />
            <rect x="6" y="7" width="28" height="6" rx="3" fill={`url(#${uid}-cust)`} />
            <line x1="11.5" y1="18.5" x2="28.5" y2="18.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="17.5" cy="18.5" r="3" fill="#F4C84A" />
            <line x1="11.5" y1="26" x2="28.5" y2="26" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="24" cy="26" r="3" fill="#F05A91" />
          </svg>
        );
    }
  };

  return (
    <div className="inline-flex p-[2px] rounded-full cft-pink-red-gradient shadow-[0_6px_16px_-8px_rgba(217,35,75,0.45)] shrink-0">
      <div className={`${boxSize} rounded-full bg-white flex items-center justify-center`}>
        {renderGraphic()}
      </div>
    </div>
  );
}
