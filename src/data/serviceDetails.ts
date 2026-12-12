import { ServiceItem } from '../types/site';

export interface ServiceReferenceMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ServiceDetailContent {
  id: string;
  tagline: string;
  customerBenefit: string;
  overview: string;
  howItWorks: { title: string; detail: string }[];
  keyBenefits: string[];
  useCases: string[];
  referenceMedia?: ServiceReferenceMedia;
  extraAction?: { label: string; to: string };
}

export const REFERENCE_STAND_IMAGE: ServiceReferenceMedia = {
  src: '/assets/aistudio/google-review-stand-transparent.webp',
  alt: 'Click-Fast Technology acrylic countertop Google Review QR and NFC stand with customizable logo and business name placement',
  caption: 'Acrylic countertop stand with Tap or Scan access and custom business logo placement.',
  width: 852,
  height: 1181,
};

export const REFERENCE_CARDS_IMAGE: ServiceReferenceMedia = {
  src: '/assets/aistudio/click-fast-technology-review-cards_f30cec3a.webp',
  alt: 'Click-Fast Technology branded Google Review, Instagram, and Facebook Tap or Scan QR cards',
  caption: 'Click-Fast Technology branded Tap & QR cards for Google Reviews, Instagram, and Facebook.',
  width: 1133,
  height: 1238,
};

export const SERVICE_DETAILS_BY_ID: Record<string, ServiceDetailContent> = {
  'srv-dynamic-qr-stand': {
    id: 'srv-dynamic-qr-stand',
    tagline: 'Replace counter clutter with one crisp acrylic stand linked to every customer touchpoint.',
    customerBenefit: 'Customers scan once at the counter and tap directly to what they need.',
    overview:
      'Instead of taping separate paper QR codes for payments, reviews, and social profiles across your billing desk, the Dynamic QR Stand brings your active business connections into one neat countertop display tailored around your brand name.',
    howItWorks: [
      {
        title: 'Choose Your Active Destinations',
        detail: 'Share the exact links you want customers to reach—WhatsApp, UPI, Google Profile, Instagram, maps, or website.',
      },
      {
        title: 'Configure & Print Your Stand',
        detail: 'We prepare your clean acrylic countertop stand layout with your business name and logo area.',
      },
      {
        title: 'Place at Reception or Billing',
        detail: 'Customers point any smartphone camera at the stand and open your connected links right away.',
      },
    ],
    keyBenefits: [
      'Keeps reception desks, cash counters, and dining tables clean and organized',
      'Works with standard smartphone cameras—no separate app install needed for visitors',
      'Presents your business name and branding neatly to walk-in guests',
      'Designed around dynamic link configuration—confirm update options directly with Sam',
    ],
    useCases: [
      'Cafés, bakeries, and restaurant billing or table counters',
      'Salons, spas, and grooming studios at the checkout mirror or reception',
      'Clinics, dental offices, and diagnostic front desks',
      'Local retail stores, showrooms, and service counters',
    ],
    referenceMedia: REFERENCE_STAND_IMAGE,
  },
  'srv-whatsapp': {
    id: 'srv-whatsapp',
    tagline: 'Let walk-in customers message your business on WhatsApp without typing or saving a number.',
    customerBenefit: 'Opens a direct WhatsApp chat with one tap after scanning.',
    overview:
      'Many local customers prefer sending a quick WhatsApp message to ask about timings, menu items, stock, or appointments. WhatsApp Integration links your official business WhatsApp number straight from your stand so visitors can start a conversation immediately.',
    howItWorks: [
      {
        title: 'Link Your Business Number',
        detail: 'We connect your active WhatsApp or WhatsApp Business number with an optional pre-filled greeting line.',
      },
      {
        title: 'Customer Scans Your Stand',
        detail: 'A visitor scans the QR stand at your counter and selects the WhatsApp option.',
      },
      {
        title: 'Instant Chat Opens',
        detail: 'WhatsApp launches directly to your business chat thread with zero manual number entry.',
      },
    ],
    keyBenefits: [
      'Eliminates spelling mistakes and mistyped phone numbers at busy counters',
      'Makes repeat enquiries, appointment requests, and order follow-ups effortless',
      'Ideal for sharing brochures, location pins, or bills inside an existing chat',
      'Works seamlessly on both Android and iPhone devices',
    ],
    useCases: [
      'Local shops handling product availability and home-delivery enquiries',
      'Clinics and salons confirming upcoming appointments over WhatsApp',
      'Service centers sharing repair status updates with walk-in customers',
      'Restaurants receiving direct takeaway or table booking messages',
    ],
  },
  'srv-upi-payment': {
    id: 'srv-upi-payment',
    tagline: 'Offer clean, quick access to your official merchant UPI payment option alongside your brand links.',
    customerBenefit: 'Keeps checkout fast while keeping your counter uncluttered.',
    overview:
      'Customers across India expect quick UPI checkout, yet counters often end up covered with faded cardboard standees. Including your official merchant UPI option inside your Click-Fast Technology setup keeps billing tidy and easy to reach.',
    howItWorks: [
      {
        title: 'Verify Your Official Merchant UPI Details',
        detail: 'Provide your business UPI details so payments always go directly to your own merchant account.',
      },
      {
        title: 'Add to Your Stand Flow',
        detail: 'Your UPI payment option is placed cleanly alongside your contact and social links.',
      },
      {
        title: 'Customer Pays in Their Preferred UPI App',
        detail: 'Customers scan and complete payment using Google Pay, PhonePe, Paytm, or BHIM.',
      },
    ],
    keyBenefits: [
      'Payments go directly to your own verified UPI account—Click-Fast Technology does not process or hold funds',
      'Reduces cardboard standee clutter on small retail and café billing desks',
      'Familiar, convenient checkout experience for everyday walk-in buyers',
      'Pairs naturally with post-payment feedback and social follow links',
    ],
    useCases: [
      'Quick-service cafés, bakeries, and food counters',
      'Neighborhood pharmacies, grocery stores, and boutiques',
      'Salons, wellness studios, and consultation desks',
      'Electronics repair shops and local service providers',
    ],
  },
  'srv-google-business': {
    id: 'srv-google-business',
    tagline: 'Guide happy customers straight to your official Google Business Profile in seconds.',
    customerBenefit: 'Removes the friction of searching your store name manually on Google.',
    overview:
      'Customers often want to check your opening hours, view photos, or leave genuine feedback on Google—but rarely search for a listing manually after leaving a shop. Google Business Profile access routes visitors directly to your official listing from one scan.',
    howItWorks: [
      {
        title: 'Connect Your Official Google Profile Link',
        detail: 'We link directly to your verified Google Business Profile and review entry URL.',
      },
      {
        title: 'Display at Checkout or Reception',
        detail: 'Place the stand where satisfied customers naturally pause while billing or waiting.',
      },
      {
        title: 'One-Scan Direct Access',
        detail: 'Customers land straight on your profile to view details or share an honest Google review.',
      },
    ],
    keyBenefits: [
      'Saves customers from typing your business name and picking among look-alike listings',
      'Makes it simple for visitors to save your official listing, photos, and opening hours',
      'Encourages transparent, voluntary customer feedback directly on Google',
      'Matches cleanly with tabletop review stands and branded review cards',
    ],
    useCases: [
      'Restaurants and cafés inviting diners to share meal feedback',
      'Clinics, dentists, and optical stores serving local families',
      'Salons, gyms, and coaching centers building local trust',
      'Home-service and automotive workshops at billing handoff',
    ],
    referenceMedia: REFERENCE_STAND_IMAGE,
  },
  'srv-review-assistant': {
    id: 'srv-review-assistant',
    tagline: 'Compact branded QR cards that put your official Google, Instagram, and Facebook profiles in every customer interaction.',
    customerBenefit: 'Easy to hand over at tables, delivery handoffs, or client meetings.',
    overview:
      'Alongside countertop acrylic stands, Click-Fast Technology offers sleek branded Tap & QR cards tailored with your logo and official business links. They work seamlessly for field staff, restaurant table checks, salon stylists, and in-person client meetings.',
    howItWorks: [
      {
        title: 'Choose Your Card Links',
        detail: 'Select the official business destination—Google Business Profile, Instagram, Facebook, or your multi-link business hub.',
      },
      {
        title: 'Branded Card Preparation',
        detail: 'Your cards are prepared with clean typography, high-contrast QR readability, and your business identity.',
      },
      {
        title: 'Scan Anywhere in Seconds',
        detail: 'Customers scan directly with their smartphone camera to follow your page or share voluntary genuine feedback on Google.',
      },
    ],
    keyBenefits: [
      'Portable format ideal for table service, home visits, deliveries, and networking',
      'Direct one-scan access to official Google Business Profile and social pages',
      'Clean, durable alternative to disposable paper flyers and handwritten usernames',
      'Pairs seamlessly with your countertop Click-Fast acrylic QR stand',
    ],
    useCases: [
      'Salons and clinics sharing official profile links right after an appointment',
      'Restaurants and cafés presenting compact QR cards with the bill folder',
      'Local retail, real estate, and service technicians meeting clients on site',
      'Fitness trainers, studios, and consultants sharing profiles at events',
    ],
    referenceMedia: REFERENCE_CARDS_IMAGE,
  },
  'srv-location-contact': {
    id: 'srv-location-contact',
    tagline: 'Give visitors one-tap Google Maps directions and direct phone access whenever they need you.',
    customerBenefit: 'Helps customers find your exact entrance and save your number effortlessly.',
    overview:
      'Local businesses tucked inside shopping complexes, residential lanes, or upper floors often spend time explaining landmarks over the phone. Location & Map Integration connects your exact Google Maps pin and public contact number so customers can navigate or share your spot cleanly.',
    howItWorks: [
      {
        title: 'Pin Your Exact Business Location',
        detail: 'We link your verified Google Maps coordinates and public contact phone number.',
      },
      {
        title: 'Customer Taps Directions or Call',
        detail: 'From the scan hub, visitors launch turn-by-turn navigation or dial directly.',
      },
      {
        title: 'Easy Forwarding to Friends & Family',
        detail: 'Customers can quickly copy or forward your map pin when recommending your store.',
      },
    ],
    keyBenefits: [
      'Reduces "where is your shop?" phone calls with exact map navigation',
      'Lets walk-in guests save your store phone number with zero manual typing',
      'Makes word-of-mouth referrals easier when customers share your location link',
      'Works cleanly with Google Maps on Android and iOS',
    ],
    useCases: [
      'Offices, clinics, and studios located inside multi-floor commercial complexes',
      'Neighborhood cafés and specialty shops off main roads',
      'Showrooms and wholesale stores guiding first-time visitors',
      'Service workshops where customers drop off and pick up items later',
    ],
  },
  'srv-instagram-social': {
    id: 'srv-instagram-social',
    tagline: 'Turn walk-in footfall into loyal followers across Instagram, Facebook, YouTube, and your website.',
    customerBenefit: 'Connects in-store visitors to your online catalog and social updates in one scan.',
    overview:
      'Asking visitors to remember and search an Instagram handle or website URL rarely works after they walk out the door. Website and Social Media Links unite your official Instagram, Facebook, YouTube, and website right inside your QR stand or branded social follow cards.',
    howItWorks: [
      {
        title: 'Gather Your Official Handles & Website',
        detail: 'Share your verified Instagram, Facebook, YouTube, or official website URLs.',
      },
      {
        title: 'Link to Your Stand or Follow Cards',
        detail: 'We connect your chosen channels cleanly so visitors see familiar social destinations.',
      },
      {
        title: 'One-Scan Follow & Browse',
        detail: 'Walk-in customers open your profile immediately to follow updates, menus, or new arrivals.',
      },
    ],
    keyBenefits: [
      'Eliminates hard-to-spell handles and look-alike social accounts',
      'Helps local boutiques, cafés, and salons stay connected with customers between visits',
      'Supports both multi-link QR stands and dedicated Instagram/Facebook follow cards',
      'Directs visitors straight to online catalogs, menus, or booking pages',
    ],
    useCases: [
      'Boutiques, apparel stores, and jewelry shops showcasing new arrivals on Instagram',
      'Cafés and bakeries sharing seasonal menus and daily specials',
      'Salons, tattoo studios, and fitness coaches sharing portfolio reels',
      'Local brands directing visitors to their official website or Facebook page',
    ],
    referenceMedia: REFERENCE_CARDS_IMAGE,
  },
  'srv-custom-setup': {
    id: 'srv-custom-setup',
    tagline: 'Tailor the stand branding, logo placement, and exact channel mix to fit your storefront.',
    customerBenefit: 'Only the channels your business actually uses—branded around your identity.',
    overview:
      'Every local business operates differently: a clinic may highlight Google Reviews, Maps, and WhatsApp, while a boutique focuses on Instagram, UPI, and its website. Customize Your Business QR Experience configures your stand layout, business logo placement, and destination list specifically for your counter.',
    howItWorks: [
      {
        title: 'Discuss Your Counter Setup with Sam',
        detail: 'Share your business logo, counter layout, and the exact links that matter to your customers.',
      },
      {
        title: 'Approve Your Personalized Configuration',
        detail: 'Review how your business name, logo zone, and connected channels are arranged.',
      },
      {
        title: 'Ready-to-Place Countertop Stand',
        detail: 'Receive a neat stand tailored to your brand without unused buttons or cluttered links.',
      },
    ],
    keyBenefits: [
      'Dedicated logo and optional business name placement right on the stand',
      'Zero irrelevant links—show only the active platforms you maintain',
      'Supports single-desk stores as well as coordinated multi-counter setups',
      'Direct one-to-one setup guidance from Sam at Click-Fast Technology',
    ],
    useCases: [
      'Multi-counter salons, restaurants, and retail showrooms needing consistent branding',
      'Specialty studios wanting their own logo clearly presented on the stand',
      'Businesses pairing a main countertop stand with portable Tap/QR cards',
      'New store openings looking for a clean, modern reception setup from day one',
    ],
    referenceMedia: REFERENCE_STAND_IMAGE,
  },
};

export function getServiceDetail(service: ServiceItem): ServiceDetailContent {
  const byId = SERVICE_DETAILS_BY_ID[service.id];
  if (byId) return byId;

  // Fallback by iconKey for any additional service entry
  const iconFallbackMap: Partial<Record<ServiceItem['iconKey'], string>> = {
    qr: 'srv-dynamic-qr-stand',
    whatsapp: 'srv-whatsapp',
    upi: 'srv-upi-payment',
    google: 'srv-google-business',
    review: 'srv-review-assistant',
    map: 'srv-location-contact',
    instagram: 'srv-instagram-social',
    video: 'srv-instagram-social',
    custom: 'srv-custom-setup',
  };
  const fallbackId = iconFallbackMap[service.iconKey];
  if (fallbackId && SERVICE_DETAILS_BY_ID[fallbackId]) {
    return {
      ...SERVICE_DETAILS_BY_ID[fallbackId],
      id: service.id,
      overview: service.description,
    };
  }

  return {
    id: service.id,
    tagline: service.description,
    customerBenefit: 'Gives walk-in customers fast, direct access from a single countertop scan.',
    overview: service.description,
    howItWorks: [
      {
        title: 'Share Your Official Business Details',
        detail: 'Provide the verified link or contact details you want connected to your stand.',
      },
      {
        title: 'Configure Your Dynamic Stand',
        detail: 'We include this destination cleanly inside your Click-Fast Technology QR experience.',
      },
      {
        title: 'Scan & Connect at Your Counter',
        detail: 'Customers scan once with their phone camera and reach your business immediately.',
      },
    ],
    keyBenefits: [
      'Simple, one-scan access without manual searching or typing',
      'Keeps your counter neat with one unified acrylic QR stand',
      'Configured specifically for your active business channels',
    ],
    useCases: [
      'Local retail shops and service desks',
      'Cafés, restaurants, clinics, and studios',
    ],
  };
}
