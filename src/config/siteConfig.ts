/**
 * ============================================================================
 * EZANA SHOP — EBOOK CONFIGURATION (EASY TO CUSTOMIZE)
 * Edit pricing, payment links, and contact details below.
 * ============================================================================
 */
export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  bookTitleAm: string;
  bookTitleEn: string;
  bookSubtitle: string;
  editionBadge: string;
  coverImage: string;
  /** Editable price placeholder — replace "___" with your actual price (e.g. "399") */
  priceAmount: string;
  currency: string;
  priceNote: string;
  /** Configurable payment / order URL (e.g. "https://ye-buna.com/..." or "#how") */
  paymentUrl: string;
  /** Set true if paymentUrl is an external checkout link that should open in a new tab */
  paymentOpensNewTab: boolean;
  /** Editable contact details */
  contactPhoneDisplay: string;
  contactPhoneHref: string;
  contactTelegramHandle: string;
  contactTelegramUrl: string;
  contactEmail: string;
  copyrightYear: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'EZANA SHOP',
  brandTagline: 'Smart Solutions. Real Growth.',
  bookTitleAm: 'የሀብታምነት ሳይንስ',
  bookTitleEn: 'THE SCIENCE OF GETTING RICH',
  bookSubtitle: 'የስኬት መጽሐፍ እና የለውጥ መመሪያ',
  editionBadge: 'OFFICIAL MASTER EDITION · 50+ PAGES · BILINGUAL AMHARIC & ENGLISH',
  coverImage: '/images/ebook-cover.jpg',
  priceAmount: '999',
  currency: 'ብር',
  priceNote: 'አንድ ጊዜ ክፍያ · ዲጂታል መጽሐፍ (50+ Pages Master Edition eBook)',
  paymentUrl:
    'https://ye-buna.com/kassahunmulatu?ref=product_detail&product=6b1737760a7ac_kassahunmulatu',
  paymentOpensNewTab: true,
  contactPhoneDisplay: '0915508167',
  contactPhoneHref: 'tel:+251915508167',
  contactTelegramHandle: '@ezanashop',
  contactTelegramUrl: 'https://ye-buna.com/kassahunmulatu?ref=product_detail&product=6b1737760a7ac_kassahunmulatu',
  contactEmail: 'kmulatu21@gmail.com',
  copyrightYear: '2026',
};
