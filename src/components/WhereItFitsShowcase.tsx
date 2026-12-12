import { useState } from 'react';
import storeShowroomImg from '../assets/images/store_showroom_counter_1795584945227.webp';
import cafeRestaurantImg from '../assets/images/cafe_restaurant_counter_1795584946992.webp';
import officeConsultancyImg from '../assets/images/office_consultancy_reception_1795584945222.webp';
import clinicWellnessImg from '../assets/images/clinic_wellness_reception_1795584945412.webp';
import salonSpaImg from '../assets/images/salon_spa_reception_1795584948970.webp';
import boutiqueRetailImg from '../assets/images/boutique_retail_counter_1795584948200.webp';

interface BusinessCategoryCardItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  surfaceTint: 'white' | 'pink';
}

const BUSINESS_CATEGORIES: BusinessCategoryCardItem[] = [
  {
    number: '01',
    title: 'Local Stores & Showrooms',
    description:
      'Make payments, share WhatsApp contacts, and help customers discover your business through one scan.',
    imageSrc: storeShowroomImg,
    imageAlt:
      'Modern local retail store and showroom interior featuring a clean wooden and stone billing counter',
    surfaceTint: 'white',
  },
  {
    number: '02',
    title: 'Cafés & Restaurants',
    description:
      'Connect customers to your menu links, UPI payments, Instagram, location, and review page.',
    imageSrc: cafeRestaurantImg,
    imageAlt:
      'Welcoming modern café and restaurant counter with espresso bar and inviting tables in natural light',
    surfaceTint: 'pink',
  },
  {
    number: '03',
    title: 'Offices & Consultancies',
    description:
      'Share your business contact, WhatsApp, website, and location without separate printed visiting cards.',
    imageSrc: officeConsultancyImg,
    imageAlt:
      'Clean modern office and consultancy reception desk with natural daylight and glass meeting room',
    surfaceTint: 'white',
  },
  {
    number: '04',
    title: 'Clinics & Wellness Centers',
    description:
      'Help visitors access appointment contacts, operating information, and directions through one QR scan.',
    imageSrc: clinicWellnessImg,
    imageAlt:
      'Spotless modern clinic and wellness center reception desk with calm waiting area and natural greenery',
    surfaceTint: 'pink',
  },
  {
    number: '05',
    title: 'Salons, Spas & Studios',
    description:
      'Showcase your work, connect clients to WhatsApp bookings, and share your social profiles.',
    imageSrc: salonSpaImg,
    imageAlt:
      'Refined modern salon, spa, and studio reception counter with marble finish and styling mirrors behind',
    surfaceTint: 'white',
  },
  {
    number: '06',
    title: 'Boutiques & Local Retail',
    description:
      'Bring your social catalogue, payment option, and store contact details together in one place.',
    imageSrc: boutiqueRetailImg,
    imageAlt:
      'Stylish modern boutique and fashion retail checkout counter with curated clothing displays in background',
    surfaceTint: 'pink',
  },
];

function CategoryPhotoFrame({
  src,
  alt,
  number,
  title,
  priority,
}: {
  src: string;
  alt: string;
  number: string;
  title: string;
  priority: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="aspect-[4/3] w-full rounded-[12px] bg-[#FFF1F6] border border-[#F05A91]/20 flex flex-col items-center justify-center p-5 text-center">
        <span className="font-mono-tabular text-xs font-bold text-[#D83C79]">{number}</span>
        <p className="mt-1.5 text-sm font-display font-bold text-[#24212A]">{title}</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-[#FFF1F6] border border-[#F05A91]/15">
      <img
        src={src}
        alt={alt}
        width={960}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
      />
    </div>
  );
}

export function WhereItFitsShowcase() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {BUSINESS_CATEGORIES.map((item, idx) => (
          <article
            key={item.number}
            style={{ animationDelay: `${idx * 65}ms` }}
            className={`cft-fit-card group h-full flex flex-col rounded-[var(--radius-card)] border border-[#F05A91]/28 p-3.5 sm:p-4 shadow-[0_14px_30px_-24px_rgba(216,60,121,0.38)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D83C79]/75 hover:shadow-[0_20px_38px_-24px_rgba(216,60,121,0.45)] ${
              item.surfaceTint === 'pink' ? 'bg-[#FFF5F9]' : 'bg-white'
            }`}
          >
            {/* Realistic Business Category Photograph */}
            <CategoryPhotoFrame
              src={item.imageSrc}
              alt={item.imageAlt}
              number={item.number}
              title={item.title}
              priority={idx < 3}
            />

            {/* Immediately Visible Category Number, Title & Description */}
            <div className="flex-1 flex flex-col px-1.5 pt-4 pb-1.5">
              <div className="flex items-start gap-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F4C84A] text-[#24212A] font-mono-tabular text-xs font-bold shrink-0 mt-0.5">
                  {item.number}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[17px] sm:text-lg font-display font-bold text-[#24212A] leading-snug tracking-tight">
                    {item.title}
                  </h2>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-[2px] w-10 rounded-full bg-[#F05A91] transition-all duration-300 group-hover:w-16 group-hover:bg-[#D83C79]"
                  />
                </div>
              </div>

              <p className="mt-3 text-sm text-[#5B5662] leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 text-xs sm:text-sm text-[#68636D] leading-relaxed">
        These categories illustrate everyday local businesses where Click-Fast acrylic QR stands can
        be placed. Each stand is configured individually with your chosen links and optional
        services.
      </p>
    </div>
  );
}
