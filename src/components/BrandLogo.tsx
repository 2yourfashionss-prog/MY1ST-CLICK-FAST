export const OFFICIAL_BRAND_LOGO_PATH = '/assets/brand/click-fast-technology-logo.png';
export const OFFICIAL_BRAND_LOGO_UI_WEBP = '/assets/brand/click-fast-technology-logo-256.webp';
export const OFFICIAL_BRAND_LOGO_UI_PNG = '/assets/brand/click-fast-technology-logo-256.png';

interface BrandLogoProps {
  variant?: 'horizontal' | 'icon' | 'wordmark';
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  className?: string;
}

/**
 * Official Click-Fast Technology master brand logo component.
 * Renders optimized 256x256 WebP/PNG variants of the official emblem for fast UI loads
 * while preserving the untouched 1254x1254 master PNG for Open Graph & JSON-LD metadata.
 */
export function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  inverted = false,
  className = '',
}: BrandLogoProps) {
  const imageDimension =
    variant === 'icon'
      ? size === 'sm'
        ? 40
        : size === 'lg'
          ? 64
          : 48
      : size === 'sm'
        ? 36
        : size === 'lg'
          ? 56
          : 44;

  const imageSizeClass =
    variant === 'icon'
      ? size === 'sm'
        ? 'w-10 h-10'
        : size === 'lg'
          ? 'w-16 h-16'
          : 'w-12 h-12'
      : size === 'sm'
        ? 'w-9 h-9'
        : size === 'lg'
          ? 'w-14 h-14'
          : 'w-10 h-10 sm:w-11 sm:h-11';

  const textSize =
    size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base sm:text-[17px]';

  const logoImage = (
    <picture className="inline-flex shrink-0">
      <source srcSet={OFFICIAL_BRAND_LOGO_UI_WEBP} type="image/webp" />
      <img
        src={OFFICIAL_BRAND_LOGO_UI_PNG}
        alt={variant === 'icon' ? 'Click-Fast Technology official logo' : ''}
        width={imageDimension}
        height={imageDimension}
        decoding="async"
        loading="eager"
        draggable={false}
        className={`${imageSizeClass} aspect-square object-contain shrink-0 select-none`}
      />
    </picture>
  );

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        {logoImage}
      </span>
    );
  }

  if (variant === 'wordmark') {
    return (
      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap ${textSize} ${
          inverted ? 'text-[var(--clr-bg)]' : 'text-[var(--clr-text)]'
        } ${className}`}
      >
        Click-Fast Technology
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {logoImage}
      <span
        className={`font-display font-bold tracking-tight ${textSize} ${
          inverted ? 'text-[var(--clr-bg)]' : 'text-[var(--clr-text)]'
        }`}
      >
        Click-Fast Technology
      </span>
    </span>
  );
}
