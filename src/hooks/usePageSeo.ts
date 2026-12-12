import { useEffect } from 'react';
import { OFFICIAL_BRAND_LOGO_PATH } from '../components/BrandLogo';
import { PageSeoConfig } from '../types/site';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertOrganizationJsonLd(origin: string, absoluteLogoUrl: string) {
  const scriptId = 'cft-organization-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Click-Fast Technology',
    url: `${origin}/`,
    slogan: 'One Scan. Every Connection.',
    logo: {
      '@type': 'ImageObject',
      url: absoluteLogoUrl,
      width: 1254,
      height: 1254,
    },
    image: absoluteLogoUrl,
    telephone: '+91 7020136077',
    areaServed: 'Pune, Maharashtra, India',
    founder: {
      '@type': 'Person',
      name: 'Sam',
      jobTitle: 'Founder & CEO',
    },
    description:
      'Click-Fast Technology provides premium acrylic dynamic QR stands for local businesses to connect customers to Google Business Profile, WhatsApp, social media, location maps, contact details, and UPI payment options.',
  };

  script.textContent = JSON.stringify(orgSchema);
}

export function usePageSeo(config: {
  title: string;
  metaDescription: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}) {
  useEffect(() => {
    const origin = window.location.origin;
    const path = config.canonicalUrl || window.location.pathname;
    const fullUrl = path.startsWith('http')
      ? path
      : `${origin}${path.startsWith('/') ? path : `/${path}`}`;
    const absoluteLogoUrl = `${origin}${OFFICIAL_BRAND_LOGO_PATH}`;

    document.title = config.title;
    upsertMeta('name', 'description', config.metaDescription);
    upsertMeta('name', 'robots', config.noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Click-Fast Technology');
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.metaDescription);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'og:image', absoluteLogoUrl);
    upsertMeta('property', 'og:image:type', 'image/png');
    upsertMeta('property', 'og:image:width', '1254');
    upsertMeta('property', 'og:image:height', '1254');
    upsertMeta('property', 'og:image:alt', 'Click-Fast Technology official logo');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.metaDescription);
    upsertMeta('name', 'twitter:image', absoluteLogoUrl);
    upsertMeta('name', 'twitter:image:alt', 'Click-Fast Technology official logo');

    upsertCanonical(fullUrl);
    upsertOrganizationJsonLd(origin, absoluteLogoUrl);
  }, [config.title, config.metaDescription, config.canonicalUrl, config.noIndex]);
}

export function resolveSeoConfig(
  seoByRoute: Record<string, PageSeoConfig>,
  route: string,
  fallbackTitle: string,
  fallbackDescription: string
) {
  const entry = seoByRoute[route];
  if (entry) {
    return {
      title: entry.title,
      metaDescription: entry.metaDescription,
      canonicalUrl: route,
      noIndex: entry.noIndex,
    };
  }
  return {
    title: fallbackTitle,
    metaDescription: fallbackDescription,
    canonicalUrl: route,
    noIndex: false,
  };
}
