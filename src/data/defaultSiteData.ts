import { SiteData } from '../types/site';

/**
 * Honest default content for Click-Fast Technology.
 * Includes Sam's real contact number (+91 7020136077) and Founder name (Sam).
 * All unconfirmed fields remain clearly labeled placeholders; zero fake prices,
 * fake businesses, or fabricated reviews.
 */
export const DEFAULT_SITE_DATA: SiteData = {
  homepage: {
    heroTagline: 'One Scan. Every Connection.',
    heroIntro:
      'Premium acrylic dynamic QR stands for local businesses. Give customers effortless access to your key business profiles from a single countertop scan.',
    highlightStatement:
      'Our smart QR stand links one scan to multiple business profiles (WhatsApp, UPI, Instagram, Google, etc.)',
  },
  services: [
    {
      id: 'srv-dynamic-qr-stand',
      name: 'Dynamic QR Stand',
      description:
        'One clean acrylic countertop stand configured with your business branding so customers reach every active link from a single scan.',
      iconKey: 'qr',
      published: true,
    },
    {
      id: 'srv-whatsapp',
      name: 'WhatsApp Integration',
      description:
        'Let walk-in customers open a direct WhatsApp chat with your business instantly without manually typing or saving your number.',
      iconKey: 'whatsapp',
      published: true,
    },
    {
      id: 'srv-upi-payment',
      name: 'UPI Payment Link',
      description:
        'Keep billing fast and counters uncluttered by connecting your official merchant UPI payment option cleanly alongside your contact links.',
      iconKey: 'upi',
      published: true,
    },
    {
      id: 'srv-google-business',
      name: 'Google Business Profile',
      description:
        'Route visitors straight to your official Google Business Profile for opening hours, photos, directions, and voluntary customer reviews.',
      iconKey: 'google',
      published: true,
    },
    {
      id: 'srv-review-assistant',
      name: 'Branded Tap & QR Cards',
      description:
        'Compact pocket-friendly QR and Tap cards branded for your business so customers can reach your official Google, Instagram, or Facebook pages anywhere.',
      iconKey: 'review',
      published: true,
    },
    {
      id: 'srv-location-contact',
      name: 'Location & Map Integration',
      description:
        'Provide one-tap Google Maps navigation and direct phone access so visitors can find your exact location and share it easily.',
      iconKey: 'map',
      published: true,
    },
    {
      id: 'srv-instagram-social',
      name: 'Website and Social Media Links',
      description:
        'Connect walk-in visitors directly to your official Instagram, Facebook, YouTube, and website via your stand or branded follow cards.',
      iconKey: 'instagram',
      published: true,
    },
    {
      id: 'srv-custom-setup',
      name: 'Customize Your Business QR Experience',
      description:
        'Personalize your logo placement, business name display, and exact channel mix to match how your storefront serves customers.',
      iconKey: 'custom',
      published: true,
    },
  ],
  pricing: [
    {
      id: 'pkg-single-stand',
      name: 'Single Stand Package',
      audience: 'For individual storefronts, cafés, clinics and studios',
      priceLabel: '₹1,599',
      features: [
        'Acrylic dynamic QR stand setup',
        'Google Business Profile, WhatsApp, Social, Maps & UPI links',
        'Guided link configuration',
        'Direct setup support from Sam',
      ],
      highlighted: false,
      published: true,
    },
    {
      id: 'pkg-multi-counter',
      name: 'Multi-Counter Combo Package',
      audience: 'For multi-desk shops, salons and restaurants',
      priceLabel: '₹2,300',
      features: [
        'Multiple coordinated acrylic stands',
        'Unified business connection hub across counters',
        'All essential social, payment, and map links',
        'Dedicated setup coordination',
      ],
      highlighted: true,
      published: true,
    },
    {
      id: 'pkg-multi-qr',
      name: 'Multi-QR Package',
      audience: 'For businesses needing dedicated multi-QR counter connectivity',
      priceLabel: '₹2,500',
      features: [
        'Multi-QR configuration tailored to your counter workflow',
        'Connected access to WhatsApp, Google Business Profile, Social, Maps & UPI',
        'Coordinated business branding and layout setup',
        'Direct consultation and configuration support from Sam',
      ],
      highlighted: false,
      published: true,
    },
    {
      id: 'pkg-custom',
      name: 'Custom Business Requirement',
      audience:
        'For multi-branch setups or businesses requiring custom QR destinations and customized connectivity arrangements',
      priceLabel: '',
      features: [
        'Branch-specific QR destinations',
        'Tailored channel selection per counter',
        'Direct consultation with Sam',
        'Written quote shared before confirmation',
      ],
      highlighted: false,
      published: true,
    },
  ],
  faqs: [
    {
      id: 'faq-how-works',
      question: 'How does the Click-Fast Technology QR stand work?',
      answer:
        'We configure your acrylic countertop stand with a single QR code linked to your chosen business profiles. When a customer points their smartphone camera at the stand, they can immediately tap into your WhatsApp, Google Business Profile, Instagram, UPI, location map, or website.',
      published: true,
    },
    {
      id: 'faq-dynamic-updates',
      question: 'Can linked business details be updated later?',
      answer:
        'Because your stand uses a dynamic link setup, please confirm your specific update and link-management options with Sam during enquiry so everything matches your business workflow.',
      published: true,
    },
    {
      id: 'faq-linked-apps',
      question: 'Which apps and platforms can be linked?',
      answer:
        'You can connect WhatsApp, Google Business Profile, Instagram, YouTube, Facebook, UPI payment details, Google Maps location, direct phone contact, and your official website.',
      published: true,
    },
    {
      id: 'faq-pricing-packages',
      question: 'What packages and pricing options are available?',
      answer:
        'Click-Fast Technology offers four clear options: Single Stand Package (₹1,599), Multi-Counter Combo Package (₹2,300), Multi-QR Package (₹2,500), and Custom Business Requirement (Contact for Pricing) for multi-branch or customized counter setups.',
      published: true,
    },
    {
      id: 'faq-enquiry',
      question: 'How do I enquire or order a QR stand?',
      answer:
        'Call or WhatsApp Sam directly at +91 7020136077, or visit our Contact page to prepare a quick enquiry message with the links you want on your stand.',
      published: true,
    },
  ],
  founder: {
    name: 'Sam',
    role: 'Founder & CEO, Click-Fast Technology',
    photoUrl: '/assets/aistudio/founder-sam-portrait.webp',
    photoAlt: 'Sam, Founder & CEO of Click-Fast Technology',
    shortIntroduction:
      "Hi, I'm Sam, Founder & CEO of Click-Fast Technology. My vision is to build a brand that helps local businesses and small startups grow faster through simple, practical, and modern digital solutions. I believe every business deserves an easy way to connect with customers and build a stronger online presence.",
    brandPhilosophy:
      'At Click-Fast Technology, we believe technology should make business simpler. Our focus is on clean, professional counter displays and practical QR-based solutions that help customers connect with businesses effortlessly.',
    messageToCustomers:
      "To every local business owner and startup: your business deserves to be seen, discovered, and connected. Thank you for being part of the Click-Fast Technology journey. Let's grow together.",
  },
  contact: {
    contactPerson: 'Sam',
    phone: '+91 7020136077',
    whatsappNumber: '917020136077',
    email: '[Email Address Placeholder]',
    streetAddress: '[Street Address Placeholder]',
    cityStatePin: '[City, State, PIN Code Placeholder]',
    businessHours: '[Business Hours Placeholder]',
    upiId: '[UPI ID Placeholder]',
    googleMapsUrl: '',
    instagramUrl: '',
    facebookUrl: '',
    youtubeUrl: '',
  },
  seoByRoute: {
    '/': {
      route: '/',
      label: 'Home',
      title: 'Click-Fast Technology — One Scan. Every Connection.',
      metaDescription:
        'Premium acrylic dynamic QR stands for local businesses. Link WhatsApp, UPI, Instagram, Google Business Profile, and maps in one scan.',
      noIndex: false,
    },
    '/about': {
      route: '/about',
      label: 'About',
      title: 'About Click-Fast Technology — Smart Acrylic QR Stands',
      metaDescription:
        'Learn how Click-Fast Technology simplifies counter interactions by unifying scattered QR codes and links into one acrylic stand.',
      noIndex: false,
    },
    '/services': {
      route: '/services',
      label: 'Services',
      title: 'Services — Dynamic QR Stand & Link Setup | Click-Fast Technology',
      metaDescription:
        'Explore Dynamic QR Stand Setup, Google Business Profile Access, WhatsApp Integration, Social Media Links, UPI Payment Link, and custom QR counter solutions.',
      noIndex: false,
    },
    '/pricing': {
      route: '/pricing',
      label: 'Pricing',
      title: 'Pricing & Packages — Single Stand ₹1,599 | Click-Fast Technology',
      metaDescription:
        'View transparent Click-Fast Technology QR stand packages: Single Stand (₹1,599), Multi-Counter Combo (₹2,300), Multi-QR Package (₹2,500), and Custom Business Requirements.',
      noIndex: false,
    },
    '/where-it-fits': {
      route: '/where-it-fits',
      label: 'Where It Fits',
      title: 'Where It Fits — Storefronts, Offices & Retail | Click-Fast Technology',
      metaDescription:
        'See how acrylic dynamic QR stands fit local storefronts, cafés, clinics, offices, salons, and retail counters.',
      noIndex: false,
    },
    '/founder': {
      route: '/founder',
      label: 'Founder',
      title: 'Founder & CEO: Sam | Click-Fast Technology',
      metaDescription:
        'Meet Sam, Founder & CEO of Click-Fast Technology, building practical acrylic dynamic QR stands for local businesses.',
      noIndex: false,
    },
    '/faq': {
      route: '/faq',
      label: 'FAQ',
      title: 'Frequently Asked Questions | Click-Fast Technology',
      metaDescription:
        'Clear answers about how Click-Fast Technology acrylic QR stands work, linked apps, package pricing, and enquiries.',
      noIndex: false,
    },
    '/knowledge': {
      route: '/knowledge',
      label: 'Knowledge Hub',
      title: 'Knowledge Hub & AI Documentation | Click-Fast Technology',
      metaDescription:
        'Educational guides on QR codes, dynamic QR stands, digital business identity, Google Business Profile, WhatsApp Business, Instagram, and local connectivity in Pune and India.',
      noIndex: false,
    },
    '/contact': {
      route: '/contact',
      label: 'Contact',
      title: 'Contact Sam at Click-Fast Technology (+91 7020136077)',
      metaDescription:
        'Call or WhatsApp Sam at +91 7020136077 to enquire about custom acrylic dynamic QR stands for your local business.',
      noIndex: false,
    },
    '/privacy-policy': {
      route: '/privacy-policy',
      label: 'Privacy Policy',
      title: 'Privacy Policy | Click-Fast Technology',
      metaDescription: 'Privacy disclosures for Click-Fast Technology.',
      noIndex: false,
    },
    '/terms-of-service': {
      route: '/terms-of-service',
      label: 'Terms & Conditions',
      title: 'Terms & Conditions | Click-Fast Technology',
      metaDescription: 'Terms governing use of the Click-Fast Technology website and enquiries.',
      noIndex: false,
    },
    '/refund-policy': {
      route: '/refund-policy',
      label: 'Refund Policy',
      title: 'Refund Policy | Click-Fast Technology',
      metaDescription: 'Cancellation and refund guidelines for Click-Fast Technology custom acrylic QR stands.',
      noIndex: false,
    },
  },
};
