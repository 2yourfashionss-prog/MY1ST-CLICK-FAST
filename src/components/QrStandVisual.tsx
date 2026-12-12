import { useId } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { extractPhoneDigits } from '../utils/formatters';
import { OFFICIAL_BRAND_LOGO_UI_PNG, OFFICIAL_BRAND_LOGO_UI_WEBP } from './BrandLogo';
import { ScannableQrCode } from './ScannableQrCode';

const PLATFORM_ICONS_SRC = '/assets/aistudio/glossy-social-icons.webp';

// Uniform scale from the exact 1536x1024 uploaded PNG (each circular icon radius = 159.5px)
// down to SVG icon radius = 31 units inside viewBox="0 0 420 278"
const ICON_RADIUS = 31;
const PNG_SCALE = ICON_RADIUS / 159.5;
const SCALED_PNG_W = 1536 * PNG_SCALE;
const SCALED_PNG_H = 1024 * PNG_SCALE;

interface BranchConfig {
  id: string;
  colX: number;
  upperPath: string;
  lowerPath: string;
  motionPath: string;
  upperDelay: string;
  upperDotDelay: string;
  lowerDelay: string;
  lowerDotDelay: string;
  particleBegin: string;
}

const BRANCHES: BranchConfig[] = [
  {
    id: 'col-1',
    colX: 62,
    upperPath: 'M 210 10 L 210 21 Q 210 30 201 30 L 71 30 Q 62 30 62 39 L 62 53',
    lowerPath: 'M 62 121 L 62 178',
    motionPath: 'M 210 10 L 210 21 Q 210 30 201 30 L 71 30 Q 62 30 62 39 L 62 178',
    upperDelay: '0.42s',
    upperDotDelay: '0.9s',
    lowerDelay: '1.08s',
    lowerDotDelay: '1.42s',
    particleBegin: '1.2s',
  },
  {
    id: 'col-2',
    colX: 160.7,
    upperPath: 'M 210 10 L 210 21 Q 210 30 201 30 L 169.7 30 Q 160.7 30 160.7 39 L 160.7 53',
    lowerPath: 'M 160.7 121 L 160.7 178',
    motionPath: 'M 210 10 L 210 21 Q 210 30 201 30 L 169.7 30 Q 160.7 30 160.7 39 L 160.7 178',
    upperDelay: '0.54s',
    upperDotDelay: '1.02s',
    lowerDelay: '1.2s',
    lowerDotDelay: '1.54s',
    particleBegin: '2.3s',
  },
  {
    id: 'col-3',
    colX: 259.3,
    upperPath: 'M 210 10 L 210 21 Q 210 30 219 30 L 250.3 30 Q 259.3 30 259.3 39 L 259.3 53',
    lowerPath: 'M 259.3 121 L 259.3 178',
    motionPath: 'M 210 10 L 210 21 Q 210 30 219 30 L 250.3 30 Q 259.3 30 259.3 39 L 259.3 178',
    upperDelay: '0.66s',
    upperDotDelay: '1.14s',
    lowerDelay: '1.32s',
    lowerDotDelay: '1.66s',
    particleBegin: '3.4s',
  },
  {
    id: 'col-4',
    colX: 358,
    upperPath: 'M 210 10 L 210 21 Q 210 30 219 30 L 349 30 Q 358 30 358 39 L 358 53',
    lowerPath: 'M 358 121 L 358 178',
    motionPath: 'M 210 10 L 210 21 Q 210 30 219 30 L 349 30 Q 358 30 358 39 L 358 178',
    upperDelay: '0.78s',
    upperDotDelay: '1.26s',
    lowerDelay: '1.44s',
    lowerDotDelay: '1.78s',
    particleBegin: '4.5s',
  },
];

// Subtle horizontal interconnect links bridging Row 1 icons (matching reference layout)
const HORIZONTAL_BRIDGES = [
  { id: 'bridge-1', d: 'M 95 88 L 127.7 88', delay: '0.96s' },
  { id: 'bridge-2', d: 'M 193.7 88 L 226.3 88', delay: '1.08s' },
  { id: 'bridge-3', d: 'M 292.3 88 L 325 88', delay: '1.2s' },
];

interface PlatformIconNode {
  id: string;
  title: string;
  labelLines: string[];
  x: number;
  y: number;
  srcX: number;
  srcY: number;
  introDelay: string;
  loopDelay: string;
}

const PLATFORM_ICONS: PlatformIconNode[] = [
  // Row 1 (4 icons)
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    labelLines: ['WhatsApp'],
    x: 62,
    y: 88,
    srcX: 254.0,
    srcY: 319.5,
    introDelay: '0.92s',
    loopDelay: '1.0s',
  },
  {
    id: 'upi',
    title: 'UPI Payments',
    labelLines: ['UPI', 'Payments'],
    x: 160.7,
    y: 88,
    srcX: 595.5,
    srcY: 319.5,
    introDelay: '1.04s',
    loopDelay: '2.0s',
  },
  {
    id: 'phonepe',
    title: 'PhonePe',
    labelLines: ['PhonePe'],
    x: 259.3,
    y: 88,
    srcX: 937.5,
    srcY: 320.0,
    introDelay: '1.16s',
    loopDelay: '3.0s',
  },
  {
    id: 'google-business',
    title: 'Google Business Profile',
    labelLines: ['Google', 'Business'],
    x: 358,
    y: 88,
    srcX: 1279.5,
    srcY: 319.5,
    introDelay: '1.28s',
    loopDelay: '4.0s',
  },
  // Row 2 (4 icons)
  {
    id: 'phone',
    title: 'Call Now',
    labelLines: ['Call Now'],
    x: 62,
    y: 213,
    srcX: 254.5,
    srcY: 695.0,
    introDelay: '1.4s',
    loopDelay: '5.0s',
  },
  {
    id: 'website',
    title: 'Website',
    labelLines: ['Website'],
    x: 160.7,
    y: 213,
    srcX: 595.5,
    srcY: 695.0,
    introDelay: '1.52s',
    loopDelay: '6.0s',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    labelLines: ['Instagram'],
    x: 259.3,
    y: 213,
    srcX: 937.5,
    srcY: 695.5,
    introDelay: '1.64s',
    loopDelay: '7.0s',
  },
  {
    id: 'facebook',
    title: 'Facebook',
    labelLines: ['Facebook'],
    x: 358,
    y: 213,
    srcX: 1279.5,
    srcY: 695.0,
    introDelay: '1.76s',
    loopDelay: '8.0s',
  },
];

/**
 * Smoothly animated QR Connection Mini Showcase for Click-Fast Technology.
 * Preserves the exact card composition, acrylic stand placement, 8 circular platform
 * icons (2 rows of 4), connecting circuit lines, and footer while rendering a genuine,
 * standards-compliant scannable QR code linked to Click-Fast Technology's verified contact.
 */
export function QrStandVisual() {
  const { data } = useSiteData();
  const uid = `cft-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const lineGradId = `${uid}-line-grad`;
  const subLineGradId = `${uid}-subline-grad`;
  const ringGradId = `${uid}-ring-grad`;
  const goldRimId = `${uid}-gold-rim`;
  const nodeGlowId = `${uid}-node-glow`;
  const iconGlowId = `${uid}-icon-glow`;
  const particleGlowId = `${uid}-particle-glow`;
  const orbitGradAId = `${uid}-orbit-a`;
  const orbitGradBId = `${uid}-orbit-b`;

  // Real, verified Click-Fast Technology contact link from site data (clean 25x25 Version 2 QR)
  const contactDigits =
    extractPhoneDigits(data.contact.whatsappNumber || data.contact.phone) || '917020136077';
  const scannableQrUrl = `https://wa.me/${contactDigits}`;

  return (
    <figure
      aria-label="One QR Code to Eight Connected Platforms: Click-Fast Technology acrylic dynamic QR stand with scannable QR code connected to WhatsApp, UPI Payments, PhonePe, Google Business, Call Now, Website, Instagram, and Facebook."
      className="relative w-full max-w-[468px] mx-auto select-none"
    >
      {/* Outer luminous pink-gold rim preserving the white rounded showcase card */}
      <div className="rounded-[20px] p-[2px] bg-[linear-gradient(155deg,#F7D16A_0%,#F05A91_48%,#F7C95B_100%)] shadow-[0_24px_52px_-22px_rgba(36,33,42,0.38)]">
        <div className="relative rounded-[18px] bg-[linear-gradient(180deg,#FFFFFF_0%,#FFF7FA_42%,#FFF3F8_58%,#FFFFFF_100%)] overflow-hidden">
          {/* Soft ambient pink-to-gold aura behind the acrylic QR stand */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[62px] left-1/2 -translate-x-1/2 w-[360px] h-[250px] rounded-full opacity-55 blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(240,90,145,0.28) 0%, rgba(244,200,74,0.22) 52%, rgba(255,255,255,0) 76%)',
            }}
          />

          <div className="relative z-10 px-3.5 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5">
            {/* Preserved Connectivity Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-[#F4C84A]/70 shadow-[0_4px_14px_-8px_rgba(240,90,145,0.45)]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#F4C84A] shadow-[0_0_6px_rgba(244,200,74,0.85)]"
                  aria-hidden="true"
                />
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.1em] uppercase text-[#E52579]">
                  One QR Code → 8 Connected Platforms
                </span>
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#F4C84A] shadow-[0_0_6px_rgba(244,200,74,0.85)]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2 text-[15px] sm:text-[17px] font-display font-extrabold tracking-tight text-[#24212A]">
                One QR Code.{' '}
                <span className="text-[#E52579]">Multiple Connections.</span>
              </p>
            </div>

            {/* Central Acrylic QR Stand with Smooth Orbiting Energy Rings & Real Scannable QR */}
            <div className="cft-qr-stand-enter relative mt-3.5 mx-auto w-[184px] sm:w-[204px] z-10">
              {/* Smooth GPU-composited golden-pink orbiting light ribbons behind the stand */}
              <svg
                viewBox="0 0 320 240"
                aria-hidden="true"
                className="cft-stand-orbits pointer-events-none absolute -inset-x-12 top-2 w-[calc(100%+6rem)] h-[calc(100%-0.5rem)] overflow-visible z-0"
              >
                <defs>
                  <linearGradient id={orbitGradAId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F05A91" stopOpacity="0.12" />
                    <stop offset="32%" stopColor="#F4C84A" stopOpacity="0.88" />
                    <stop offset="72%" stopColor="#FFF4C2" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#F05A91" stopOpacity="0.12" />
                  </linearGradient>
                  <linearGradient id={orbitGradBId} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F4C84A" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="#F05A91" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#F4C84A" stopOpacity="0.85" />
                  </linearGradient>
                </defs>

                <g className="cft-orbit-ring-a">
                  <ellipse
                    cx="160"
                    cy="118"
                    rx="142"
                    ry="40"
                    transform="rotate(-14 160 118)"
                    fill="none"
                    stroke={`url(#${orbitGradAId})`}
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="160"
                    cy="118"
                    rx="142"
                    ry="40"
                    transform="rotate(-14 160 118)"
                    fill="none"
                    stroke="#F4C84A"
                    strokeOpacity="0.24"
                    strokeWidth="6"
                  />
                </g>

                <g className="cft-orbit-ring-b">
                  <ellipse
                    cx="160"
                    cy="152"
                    rx="136"
                    ry="36"
                    transform="rotate(11 160 152)"
                    fill="none"
                    stroke={`url(#${orbitGradBId})`}
                    strokeWidth="1.8"
                  />
                  <ellipse
                    cx="160"
                    cy="152"
                    rx="136"
                    ry="36"
                    transform="rotate(11 160 152)"
                    fill="none"
                    stroke="#F05A91"
                    strokeOpacity="0.2"
                    strokeWidth="5"
                  />
                </g>
              </svg>

              {/* Acrylic Beveled Stand Shell */}
              <div className="relative z-10 rounded-[16px] p-[2.5px] bg-[linear-gradient(150deg,#F7A1C4_0%,#F05A91_35%,#F4C84A_72%,#F8E18C_100%)] shadow-[0_18px_36px_-14px_rgba(36,33,42,0.44)]">
                <div className="relative rounded-[13.5px] bg-[linear-gradient(170deg,#261E27_0%,#19141B_54%,#231A22_100%)] text-white px-3 pt-2.5 pb-3 sm:px-3.5 sm:pt-3 sm:pb-3.5 overflow-hidden">
                  {/* Subtle glass corner edge glint (never crosses the QR code) */}
                  <div
                    aria-hidden="true"
                    className="cft-stand-sheen pointer-events-none absolute -top-6 -left-8 w-24 h-24 rounded-full bg-white/10 blur-xl"
                  />

                  {/* Official Click-Fast Master Logo + Wordmark */}
                  <div className="relative flex flex-col items-center text-center">
                    <span className="inline-flex p-[1.5px] rounded-full bg-[linear-gradient(135deg,#F4C84A,#F05A91)] shadow-[0_4px_12px_rgba(244,200,74,0.3)]">
                      <picture className="inline-flex">
                        <source srcSet={OFFICIAL_BRAND_LOGO_UI_WEBP} type="image/webp" />
                        <img
                          src={OFFICIAL_BRAND_LOGO_UI_PNG}
                          alt="Click-Fast Technology official logo"
                          width={42}
                          height={42}
                          decoding="async"
                          loading="eager"
                          draggable={false}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full aspect-square object-contain bg-[#19141B] select-none"
                        />
                      </picture>
                    </span>

                    <div className="mt-1.5 leading-none">
                      <p className="text-[13px] sm:text-[14px] font-display font-extrabold tracking-tight">
                        <span className="text-white">Click-</span>
                        <span className="text-[#F4C84A]">Fast</span>
                      </p>
                      <p className="mt-0.5 text-[8.5px] sm:text-[9px] tracking-[0.2em] uppercase text-white/80 font-semibold">
                        Technology
                      </p>
                    </div>
                  </div>

                  {/* REAL, GENUINE, SCANNABLE QR CODE PANEL (Static, Unobstructed, High Contrast) */}
                  <div className="relative mt-2.5 mx-auto w-[124px] h-[124px] sm:w-[138px] sm:h-[138px] rounded-[12px] bg-white p-[7px] border-2 border-[#F4C84A] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.45)] flex items-center justify-center">
                    {/* Decorative corner scan brackets kept strictly outside QR modules */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#F05A91] rounded-tl-[2px]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#F05A91] rounded-tr-[2px]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#F05A91] rounded-bl-[2px]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#F05A91] rounded-br-[2px]"
                    />

                    <ScannableQrCode
                      value={scannableQrUrl}
                      quietZone={2}
                      ariaLabel={`Scannable QR code connecting to Click-Fast Technology (${data.contact.phone})`}
                      className="w-full h-full block"
                    />
                  </div>

                  {/* Stand Bottom Tagline Pill */}
                  <div className="mt-2.5 mx-auto w-full max-w-[144px] rounded-full bg-[linear-gradient(90deg,#F5CF55_0%,#F4C84A_50%,#F7D86A_100%)] py-1 px-2 text-center shadow-[0_4px_12px_-6px_rgba(244,200,74,0.85)]">
                    <p className="text-[9.5px] sm:text-[10px] font-bold tracking-[0.03em] text-[#1D1822]">
                      Scan · Connect · Grow
                    </p>
                  </div>
                </div>
              </div>

              {/* Translucent Acrylic Countertop Pedestal & Glowing Rose-Gold Base Disc */}
              <div aria-hidden="true" className="relative z-10 flex flex-col items-center">
                <div className="h-2 w-[78%] rounded-b-[6px] bg-[linear-gradient(90deg,#F5B2CC_0%,#FFFFFF_32%,#F8E090_68%,#F05A91_100%)] opacity-90 shadow-[0_4px_10px_rgba(240,90,145,0.28)]" />
                <div className="cft-pedestal-glow -mt-0.5 h-2.5 w-[92%] rounded-full bg-[linear-gradient(90deg,#F05A91_0%,#F4C84A_50%,#F05A91_100%)] border border-white/60 shadow-[0_6px_18px_-2px_rgba(240,90,145,0.52)]" />
              </div>
            </div>

            {/* Unified Responsive Animated SVG Connectivity Circuit & 8 Platform Icons */}
            <div className="relative w-full -mt-0.5 z-10">
              <svg
                viewBox="0 0 420 276"
                className="w-full h-auto block overflow-visible"
                role="img"
                aria-label="Animated glowing lines and traveling light pulses connecting one scannable QR code to WhatsApp, UPI Payments, PhonePe, Google Business, Call Now, Website, Instagram, and Facebook"
              >
                <defs>
                  {/* Luminous Pink-to-Gold Circuit Gradient */}
                  <linearGradient id={lineGradId} x1="210" y1="10" x2="210" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F4C84A" stopOpacity="0.98" />
                    <stop offset="52%" stopColor="#F05A91" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#F4C84A" stopOpacity="0.96" />
                  </linearGradient>

                  {/* Lower Vertical Connector Gradient */}
                  <linearGradient id={subLineGradId} x1="0" y1="121" x2="0" y2="178" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F05A91" stopOpacity="0.86" />
                    <stop offset="100%" stopColor="#F4C84A" stopOpacity="0.95" />
                  </linearGradient>

                  {/* Outer Pulse Ripple Gradient */}
                  <linearGradient id={ringGradId} x1="-34" y1="-34" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F05A91" />
                    <stop offset="52%" stopColor="#F68973" />
                    <stop offset="100%" stopColor="#F4C84A" />
                  </linearGradient>

                  {/* Golden-Pink Metallic Rim for Each Circular Platform Medallion */}
                  <linearGradient id={goldRimId} x1="-32" y1="-32" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F9DF8B" />
                    <stop offset="45%" stopColor="#F4B73F" />
                    <stop offset="78%" stopColor="#F05A91" />
                    <stop offset="100%" stopColor="#F6CF65" />
                  </linearGradient>

                  {/* Soft Warm-Yellow Radial Glow for Hub & Connection Nodes */}
                  <radialGradient id={nodeGlowId} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                    <stop offset="35%" stopColor="#F4C84A" stopOpacity="0.85" />
                    <stop offset="72%" stopColor="#F05A91" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#F4C84A" stopOpacity="0" />
                  </radialGradient>

                  {/* Soft Pink & Gold Ambient Glow Behind Each Platform Icon */}
                  <radialGradient id={iconGlowId} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F4C84A" stopOpacity="0.58" />
                    <stop offset="60%" stopColor="#F05A91" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#F05A91" stopOpacity="0" />
                  </radialGradient>

                  {/* Luminous Traveling Light Pulse */}
                  <radialGradient id={particleGlowId} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="36%" stopColor="#F8D96B" stopOpacity="0.96" />
                    <stop offset="72%" stopColor="#F05A91" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#F4C84A" stopOpacity="0" />
                  </radialGradient>

                  {/* Continuous Motion Paths for Traveling Light Pulses */}
                  {BRANCHES.map((branch) => (
                    <path key={`${branch.id}-motion`} id={`${uid}-${branch.id}-motion`} d={branch.motionPath} />
                  ))}

                  {/* Clean Circular ClipPath Isolating Each Untouched Platform Icon */}
                  <clipPath id={`${uid}-icon-clip`}>
                    <circle cx="0" cy="0" r={ICON_RADIUS - 0.8} />
                  </clipPath>
                </defs>

                {/* Soft Static Guide Tracks */}
                <g aria-hidden="true">
                  {/* Subtle center stem down to Row 1 bridge */}
                  <path
                    d="M 210 10 L 210 88"
                    fill="none"
                    stroke="#F05A91"
                    strokeOpacity="0.16"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {HORIZONTAL_BRIDGES.map((bridge) => (
                    <path
                      key={`${bridge.id}-track`}
                      d={bridge.d}
                      fill="none"
                      stroke="#F4C84A"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  ))}
                  {BRANCHES.map((branch) => (
                    <g key={`${branch.id}-tracks`}>
                      <path
                        d={branch.upperPath}
                        fill="none"
                        stroke="#F05A91"
                        strokeOpacity="0.16"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d={branch.lowerPath}
                        fill="none"
                        stroke="#F05A91"
                        strokeOpacity="0.16"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
                </g>

                {/* Animated Glowing Connecting Circuit Lines */}
                <g aria-hidden="true">
                  <path
                    d="M 210 10 L 210 88"
                    pathLength={100}
                    fill="none"
                    stroke={`url(#${lineGradId})`}
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    className="cft-qr-line"
                    style={{ animationDelay: '0.5s' }}
                  />

                  {HORIZONTAL_BRIDGES.map((bridge) => (
                    <path
                      key={bridge.id}
                      d={bridge.d}
                      pathLength={100}
                      fill="none"
                      stroke="#F4C84A"
                      strokeOpacity="0.82"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="cft-qr-line"
                      style={{ animationDelay: bridge.delay }}
                    />
                  ))}

                  {BRANCHES.map((branch) => (
                    <g key={`${branch.id}-lines`}>
                      <path
                        d={branch.upperPath}
                        pathLength={100}
                        fill="none"
                        stroke={`url(#${lineGradId})`}
                        strokeWidth="1.95"
                        strokeLinecap="round"
                        className="cft-qr-line"
                        style={{ animationDelay: branch.upperDelay }}
                      />
                      <path
                        d={branch.lowerPath}
                        pathLength={100}
                        fill="none"
                        stroke={`url(#${subLineGradId})`}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="cft-qr-line"
                        style={{ animationDelay: branch.lowerDelay }}
                      />
                    </g>
                  ))}
                </g>

                {/* Smooth Native SVG Traveling Light Pulses Flowing Along Each Circuit Branch */}
                <g className="cft-qr-particle" aria-hidden="true">
                  {BRANCHES.map((branch) => (
                    <g key={`${branch.id}-spark`} opacity="0">
                      <circle cx="0" cy="0" r="7.4" fill={`url(#${particleGlowId})`} />
                      <circle cx="0" cy="0" r="2.3" fill="#F4C84A" />
                      <circle cx="0" cy="0" r="1.05" fill="#FFFFFF" />
                      <animateMotion
                        dur="4.4s"
                        begin={branch.particleBegin}
                        repeatCount="indefinite"
                        keyPoints="0;1;1"
                        keyTimes="0;0.56;1"
                        calcMode="linear"
                      >
                        <mpath href={`#${uid}-${branch.id}-motion`} />
                      </animateMotion>
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0.95;0;0"
                        keyTimes="0;0.05;0.28;0.5;0.56;1"
                        dur="4.4s"
                        begin={branch.particleBegin}
                        repeatCount="indefinite"
                      />
                    </g>
                  ))}
                </g>

                {/* Central Glowing Connection Hub Directly Below Pedestal */}
                <g transform="translate(210, 10)" aria-hidden="true">
                  <circle cx="0" cy="0" r="11" fill={`url(#${nodeGlowId})`} className="cft-qr-halo" style={{ animationDelay: '0.32s' }} />
                  <circle cx="0" cy="0" r="3.7" fill="#F4C84A" stroke="#F05A91" strokeWidth="1" className="cft-qr-dot" style={{ animationDelay: '0.32s' }} />
                  <circle cx="0" cy="0" r="1.4" fill="#FFFFFF" className="cft-qr-dot" style={{ animationDelay: '0.32s' }} />
                </g>

                {/* Active Glowing Entry Nodes Above Row 1 and Row 2 Icons */}
                <g aria-hidden="true">
                  {BRANCHES.map((branch) => (
                    <g key={`${branch.id}-nodes`}>
                      <g transform={`translate(${branch.colX}, 53)`}>
                        <circle cx="0" cy="0" r="8" fill={`url(#${nodeGlowId})`} className="cft-qr-halo" style={{ animationDelay: branch.upperDotDelay }} />
                        <circle cx="0" cy="0" r="2.8" fill="#F4C84A" stroke="#F05A91" strokeWidth="0.85" className="cft-qr-dot" style={{ animationDelay: branch.upperDotDelay }} />
                        <circle cx="0" cy="0" r="1.05" fill="#FFFFFF" className="cft-qr-dot" style={{ animationDelay: branch.upperDotDelay }} />
                      </g>

                      <g transform={`translate(${branch.colX}, 178)`}>
                        <circle cx="0" cy="0" r="8" fill={`url(#${nodeGlowId})`} className="cft-qr-halo" style={{ animationDelay: branch.lowerDotDelay }} />
                        <circle cx="0" cy="0" r="2.8" fill="#F4C84A" stroke="#F05A91" strokeWidth="0.85" className="cft-qr-dot" style={{ animationDelay: branch.lowerDotDelay }} />
                        <circle cx="0" cy="0" r="1.05" fill="#FFFFFF" className="cft-qr-dot" style={{ animationDelay: branch.lowerDotDelay }} />
                      </g>
                    </g>
                  ))}
                </g>

                {/* All 8 Individually Animated Circular Platform Icons + Clean Labels */}
                {PLATFORM_ICONS.map((icon) => (
                  <g key={icon.id} transform={`translate(${icon.x}, ${icon.y})`} className="cft-platform-node">
                    <title>{icon.title}</title>

                    {/* Soft Pink & Gold Ambient Activation Aura */}
                    <circle
                      cx="0"
                      cy="0"
                      r={ICON_RADIUS + 8}
                      fill={`url(#${iconGlowId})`}
                      className="cft-icon-glow"
                      style={{ animationDelay: icon.loopDelay }}
                      aria-hidden="true"
                    />

                    {/* Smooth Expanding Outer-Ring Ripple */}
                    <circle
                      cx="0"
                      cy="0"
                      r={ICON_RADIUS + 1.5}
                      fill="none"
                      stroke={`url(#${ringGradId})`}
                      strokeWidth="1.6"
                      className="cft-icon-ring"
                      style={{ animationDelay: icon.loopDelay }}
                      aria-hidden="true"
                    />

                    {/* Entrance + Smooth Wave Activation + Interactive Hover Lift */}
                    <g className="cft-icon-stage" style={{ animationDelay: icon.introDelay }}>
                      <g className="cft-icon-body" style={{ animationDelay: icon.loopDelay }}>
                        <g className="cft-icon-hover">
                          {/* Subtle golden-pink metallic outer rim */}
                          <circle
                            cx="0"
                            cy="0"
                            r={ICON_RADIUS + 1.4}
                            fill="#FFFFFF"
                            stroke={`url(#${goldRimId})`}
                            strokeWidth="2.1"
                          />
                          {/* Crisp white backing */}
                          <circle cx="0" cy="0" r={ICON_RADIUS - 0.8} fill="#FFFFFF" />
                          {/* Untouched high-resolution platform icon sliced cleanly */}
                          <image
                            href={PLATFORM_ICONS_SRC}
                            x={-icon.srcX * PNG_SCALE}
                            y={-icon.srcY * PNG_SCALE}
                            width={SCALED_PNG_W}
                            height={SCALED_PNG_H}
                            clipPath={`url(#${uid}-icon-clip)`}
                            preserveAspectRatio="none"
                          />
                        </g>
                      </g>
                    </g>

                    {/* Crisp, High-Contrast Platform Label Beneath Each Circle */}
                    <text
                      x="0"
                      y={ICON_RADIUS + 15}
                      textAnchor="middle"
                      fill="#24212A"
                      stroke="#FFF8FB"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                      fontSize="10.2"
                      fontWeight="700"
                      letterSpacing="-0.01em"
                    >
                      {icon.labelLines.map((line, index) => (
                        <tspan key={line} x="0" dy={index === 0 ? 0 : 11.5}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Preserved Footer Text & Alignment */}
            <figcaption className="mt-2 pt-3 border-t border-[var(--clr-border)] flex items-center justify-between gap-2 text-xs text-[var(--clr-muted)]">
              <span>Acrylic Dynamic QR Stand</span>
              <span className="font-semibold text-[var(--clr-text)]">One Scan · Every Connection</span>
            </figcaption>
          </div>
        </div>
      </div>
    </figure>
  );
}
