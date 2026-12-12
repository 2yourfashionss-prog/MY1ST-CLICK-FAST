import { useId } from 'react';
import { Check } from 'lucide-react';

export interface PlatformServiceItem {
  id: 'whatsapp' | 'upi' | 'instagram' | 'google-profile' | 'location-map' | 'direct-call';
  label: string;
  detail: string;
  tintClass: string;
}

const CONNECTED_PLATFORMS: PlatformServiceItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: 'Direct customer chat',
    tintClass: 'bg-white',
  },
  {
    id: 'upi',
    label: 'UPI',
    detail: 'Instant merchant payment',
    tintClass: 'bg-[#FFF9FB]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: 'Social profile & updates',
    tintClass: 'bg-white',
  },
  {
    id: 'google-profile',
    label: 'Google Profile',
    detail: 'Reviews, hours & info',
    tintClass: 'bg-[#FFF9FB]',
  },
  {
    id: 'location-map',
    label: 'Location Map',
    detail: 'One-tap directions',
    tintClass: 'bg-white',
  },
  {
    id: 'direct-call',
    label: 'Direct Call',
    detail: 'Quick phone access',
    tintClass: 'bg-[#FFF9FB]',
  },
];

function PlatformLogo({ id }: { id: PlatformServiceItem['id'] }) {
  const uid = `pl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  switch (id) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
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
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
          <g transform="translate(2, 11)">
            {/* Crisp bold italic UPI wordmark */}
            <path
              d="M2.6 3.5H5.5L4.1 11.4C3.9 12.6 4.4 13.3 5.7 13.3C7 13.3 7.8 12.6 8 11.4L9.4 3.5H12.3L10.8 11.7C10.3 14.5 8.3 15.8 5.3 15.8C2.3 15.8.8 14.5 1.3 11.7L2.6 3.5Z"
              fill="#4A4E57"
            />
            <path
              d="M14.2 3.5H20C22.4 3.5 23.6 4.8 23.2 7.1C22.8 9.5 21.1 10.9 18.6 10.9H15.8L15 15.5H12.1L14.2 3.5ZM16.2 8.6H18.4C19.5 8.6 20.1 8.1 20.3 7.1C20.5 6.2 20 5.7 19 5.7H16.7L16.2 8.6Z"
              fill="#4A4E57"
            />
            <path d="M25 3.5H27.9L25.8 15.5H22.9L25 3.5Z" fill="#4A4E57" />
            {/* Authentic UPI dual saffron-orange & green directional triangles */}
            <path d="M29.4 3.3L33.2 9.5L27.5 15.7L29.4 3.3Z" fill="#EF7F1A" />
            <path d="M32.3 3.3L36.1 9.5L30.4 15.7L32.3 3.3Z" fill="#09814A" />
          </g>
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-ig`} cx="28%" cy="105%" r="125%">
              <stop offset="0%" stopColor="#FFDD55" />
              <stop offset="30%" stopColor="#FF543E" />
              <stop offset="65%" stopColor="#C837AB" />
              <stop offset="100%" stopColor="#5851DB" />
            </radialGradient>
          </defs>
          <rect x="4" y="4" width="32" height="32" rx="9" fill={`url(#${uid}-ig)`} />
          <rect x="10.2" y="10.2" width="19.6" height="19.6" rx="5.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
          <circle cx="20" cy="20" r="4.6" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
          <circle cx="25.4" cy="14.6" r="1.45" fill="#FFFFFF" />
        </svg>
      );

    case 'google-profile':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          {/* Storefront body */}
          <path d="M8.5 17.5H31.5V30.5C31.5 31.88 30.38 33 29 33H11C9.62 33 8.5 31.88 8.5 30.5V17.5Z" fill="#4285F4" />
          {/* Striped awning canopy */}
          <path d="M9.6 8.5H15.2L14 16.5C14 18.2 12.6 19.5 10.9 19.5C9.1 19.5 7.8 18 8 16.2L9.6 8.5Z" fill="#669DF6" />
          <path d="M15.2 8.5H20V16.5C20 18.2 18.7 19.5 17 19.5C15.3 19.5 14 18.2 14 16.5L15.2 8.5Z" fill="#1967D2" />
          <path d="M20 8.5H24.8L26 16.5C26 18.2 24.7 19.5 23 19.5C21.3 19.5 20 18.2 20 16.5V8.5Z" fill="#669DF6" />
          <path d="M24.8 8.5H30.4L32 16.2C32.2 18 30.9 19.5 29.1 19.5C27.4 19.5 26 18.2 26 16.5L24.8 8.5Z" fill="#1967D2" />
          {/* Crisp white Google G mark */}
          <path
            d="M28.2 25.7H24.3V27.2H26.6C26.4 28.2 25.5 28.9 24.3 28.9C22.8 28.9 21.7 27.7 21.7 26.2C21.7 24.7 22.8 23.5 24.3 23.5C25 23.5 25.6 23.8 26.1 24.2L27.2 23.1C26.4 22.4 25.4 22 24.3 22C21.9 22 20 23.9 20 26.2C20 28.6 21.9 30.5 24.3 30.5C26.7 30.5 28.3 28.8 28.3 26.4C28.3 26.1 28.3 25.9 28.2 25.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'location-map':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-pin`}>
              <path d="M20 5.5C13.65 5.5 8.5 10.65 8.5 17C8.5 24.7 18.2 33.4 19.45 34.45C19.77 34.72 20.23 34.72 20.55 34.45C21.8 33.4 31.5 24.7 31.5 17C31.5 10.65 26.35 5.5 20 5.5Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-pin)`}>
            {/* Authentic Google Maps four-color geometric segments */}
            <rect x="6" y="4" width="28" height="32" fill="#34A853" />
            <path d="M6 4H22L16 17L6 15Z" fill="#EA4335" />
            <path d="M21 4H34V18L20 17Z" fill="#4285F4" />
            <path d="M6 14.5L17.5 16.5L13 27L6 24Z" fill="#FBBC04" />
          </g>
          <circle cx="20" cy="16.8" r="4.6" fill="#FFFFFF" />
        </svg>
      );

    case 'direct-call':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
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
  }
}

function FlowArrowConnector({ index }: { index: number }) {
  const uid = `arr-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const introDelay = `${(0.18 + index * 0.14).toFixed(2)}s`;
  const loopDelay = `${(index * 1.5 + 0.55).toFixed(2)}s`;

  return (
    <div className="flex justify-center py-0.5 select-none" aria-hidden="true">
      <svg viewBox="0 0 40 34" className="w-10 h-[30px] sm:h-[34px] block overflow-visible" fill="none">
        <defs>
          <linearGradient id={`${uid}-line`} x1="20" y1="4" x2="20" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F05A91" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#F05A91" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F4C84A" stopOpacity="0.98" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4C84A" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#F4C84A" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#F4C84A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft static track */}
        <path d="M 20 5 L 20 26" stroke="#F05A91" strokeOpacity="0.18" strokeWidth="1.6" strokeLinecap="round" />

        {/* Animated pink-to-yellow vertical stem */}
        <path
          d="M 20 5 L 20 26"
          pathLength={100}
          stroke={`url(#${uid}-line)`}
          strokeWidth="1.8"
          strokeLinecap="round"
          className="cft-flow-stem"
          style={{ animationDelay: introDelay }}
        />

        {/* Sleek animated downward chevron arrowhead */}
        <path
          d="M 15.2 21.8 L 20 27.2 L 24.8 21.8"
          pathLength={100}
          stroke={`url(#${uid}-line)`}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="cft-flow-head"
          style={{ animationDelay: loopDelay }}
        />

        {/* Top warm yellow glowing connection point */}
        <g transform="translate(20, 5)">
          <circle cx="0" cy="0" r="6.5" fill={`url(#${uid}-glow)`} className="cft-flow-dot-glow" style={{ animationDelay: loopDelay }} />
          <circle cx="0" cy="0" r="2.4" fill="#F4C84A" stroke="#F05A91" strokeWidth="0.8" />
        </g>

        {/* Subtle traveling yellow pulse bead moving downward in sync */}
        <g className="cft-flow-spark" style={{ animationDelay: loopDelay }}>
          <circle cx="20" cy="6" r="4.5" fill={`url(#${uid}-glow)`} />
          <circle cx="20" cy="6" r="1.8" fill="#F4C84A" />
        </g>
      </svg>
    </div>
  );
}

export function ConnectedPlatformsList() {
  return (
    <ul className="w-full flex flex-col">
      {CONNECTED_PLATFORMS.map((item, idx) => {
        const cardLoopDelay = `${(idx * 1.5).toFixed(2)}s`;
        const isLast = idx === CONNECTED_PLATFORMS.length - 1;

        return (
          <li key={item.id} className="flex flex-col">
            <div
              className={`cft-flow-card relative rounded-[var(--radius-card)] ${item.tintClass} border border-[#F05A91]/20 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4 shadow-[0_8px_22px_-18px_rgba(36,33,42,0.22)] hover:border-[#F05A91]/55 hover:shadow-[0_14px_28px_-18px_rgba(240,90,145,0.34)] transition-all duration-200`}
              style={{ animationDelay: cardLoopDelay }}
            >
              {/* Subtle left pink-to-yellow gradient bar */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-full cft-brand-gradient opacity-80"
              />

              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 pl-1.5">
                {/* Circular authentic brand logo badge */}
                <div
                  className="cft-flow-badge relative p-[2px] rounded-full cft-brand-gradient shrink-0 shadow-[0_4px_12px_-4px_rgba(240,90,145,0.35)]"
                  style={{ animationDelay: cardLoopDelay }}
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center">
                    <PlatformLogo id={item.id} />
                  </div>
                </div>

                {/* Service title & description */}
                <div className="min-w-0">
                  <p className="text-[15px] sm:text-base font-display font-bold text-[var(--clr-text)] tracking-tight flex items-center gap-1.5">
                    <span className="truncate">{item.label}</span>
                    <Check className="w-4 h-4 text-[var(--clr-primary)] shrink-0" aria-hidden="true" />
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-[var(--clr-muted)] leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>

              {/* Selective warm yellow active connection dot */}
              <span
                aria-hidden="true"
                className="cft-flow-indicator w-2.5 h-2.5 rounded-full bg-[var(--clr-accent)] ring-4 ring-[#F4C84A]/20 shrink-0"
                style={{ animationDelay: cardLoopDelay }}
              />
            </div>

            {!isLast && <FlowArrowConnector index={idx} />}
          </li>
        );
      })}
    </ul>
  );
}
