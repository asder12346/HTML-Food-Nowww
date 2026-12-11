export const WHATSAPP_NUMBER = '2349067019742';
export const WHATSAPP_DISPLAY = '0906 701 9742';
export const WHATSAPP_CATALOG_URL = 'https://wa.me/c/2349067019742';
export const CONTACT_EMAIL = 'htmlfoods@gmail.com';
export const LOCATION_ADDRESS =
  'Fonts Hall Complex, Opposite Agape Ministries, Akure-Ilesha Road, Akure, Ondo State';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Fonts+Hall+Complex+Akure-Ilesha+Road+Akure+Ondo+State';

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_nigerian_feast_1797016899629.jpg',
  driedSeafood: '/src/assets/images/bundle_dried_seafood_1797016899670.jpg',
  palmOilSpices: '/src/assets/images/bundle_palm_oil_spices_1797016899519.jpg',
  staplesGrains: '/src/assets/images/bundle_staples_grains_1797016900555.jpg',
  jollofSuya: '/src/assets/images/dish_jollof_suya_1797016901339.jpg',
  akureDiningRoom: '/src/assets/images/dining_akure_interior_1797016900924.jpg',
} as const;

export type ExportCategoryKey =
  | 'All'
  | 'Seafood'
  | 'Soup Essentials'
  | 'Oils'
  | 'Staples'
  | 'Spices'
  | 'Snacks'
  | 'Bundle';

export type DishCategoryKey =
  | 'All'
  | 'Soups & Swallows'
  | 'Rice & Grills'
  | 'Small Plates & Drinks';

export interface ExportCategorySummary {
  id: string;
  name: string;
  countLabel: string;
  description: string;
  filterKey: ExportCategoryKey;
  image: string;
}

export interface PantryProduct {
  id: string;
  name: string;
  tag: string;
  weight: string;
  category: Exclude<ExportCategoryKey, 'All'>;
  description: string;
  priceNaira: number;
  image: string;
  type: 'package';
}

export interface DiningDish {
  id: string;
  name: string;
  category: Exclude<DishCategoryKey, 'All'>;
  spiceLevel: string;
  prepTime: string;
  description: string;
  priceNaira: number;
  image: string;
  type: 'dish';
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  orderDetail: string;
}

export const EXPORT_CATEGORIES: ExportCategorySummary[] = [
  {
    id: 'cat-seafood',
    name: 'Dried Seafood',
    countLabel: '20+ products',
    description: 'Stockfish, crayfish, dried catfish, smoked fish - vacuum sealed',
    filterKey: 'Seafood',
    image: IMAGES.driedSeafood,
  },
  {
    id: 'cat-staples',
    name: 'Staples & Grains',
    countLabel: '25+ products',
    description: 'Garri, yam flour, egusi, ogbono, beans, and more',
    filterKey: 'Staples',
    image: IMAGES.staplesGrains,
  },
  {
    id: 'cat-oils',
    name: 'Oils & Spices',
    countLabel: '15+ products',
    description: 'Palm oil, groundnut oil, suya spice, cameroon pepper',
    filterKey: 'Oils',
    image: IMAGES.palmOilSpices,
  },
  {
    id: 'cat-bundles',
    name: 'Bundle Packages',
    countLabel: '10+ bundles',
    description: 'Complete foodstuff bundles for households across Nigeria & abroad',
    filterKey: 'Bundle',
    image: IMAGES.heroFeast,
  },
];

export const EXPORT_FILTER_TABS: ExportCategoryKey[] = [
  'All',
  'Seafood',
  'Soup Essentials',
  'Oils',
  'Staples',
  'Spices',
  'Snacks',
  'Bundle',
];

export const PANTRY_PRODUCTS: PantryProduct[] = [
  {
    id: 'pkg-dried-fish',
    name: 'Premium Dried Fish Bundle',
    tag: 'Bestseller',
    weight: '5kg Pack',
    category: 'Seafood',
    description:
      'Assorted Nigerian dried fish (stockfish, crayfish, dried catfish) - 5kg export pack, vacuum sealed for freshness',
    priceNaira: 500,
    image: IMAGES.driedSeafood,
    type: 'package',
  },
  {
    id: 'pkg-ogbono-egusi',
    name: 'Ogbono & Egusi Collection',
    tag: 'Popular',
    weight: '10kg Pack',
    category: 'Soup Essentials',
    description:
      'Ground ogbono seeds and egusi (melon seeds) combo - 10kg total, perfect for authentic Nigerian soups',
    priceNaira: 1000,
    image: IMAGES.staplesGrains,
    type: 'package',
  },
  {
    id: 'pkg-palm-oil',
    name: 'Premium Palm Oil',
    tag: 'Organic',
    weight: '25L',
    category: 'Oils',
    description:
      'Pure Nigerian red palm oil, cold-pressed and unrefined - 25 liters in export-grade containers',
    priceNaira: 2500,
    image: IMAGES.palmOilSpices,
    type: 'package',
  },
  {
    id: 'pkg-yam-garri',
    name: 'Yam Flour & Garri Bundle',
    tag: 'Essential',
    weight: '20kg Pack',
    category: 'Staples',
    description:
      'Authentic pounded yam flour and premium garri (cassava flakes) - 20kg combo pack',
    priceNaira: 2000,
    image: IMAGES.staplesGrains,
    type: 'package',
  },
  {
    id: 'pkg-spice-collection',
    name: 'Nigerian Spice Collection',
    tag: 'Complete Set',
    weight: '5kg Assorted',
    category: 'Spices',
    description:
      'Complete spice set: suya spice, cameroon pepper, locust beans (iru), dried pepper - 5kg assorted',
    priceNaira: 500,
    image: IMAGES.palmOilSpices,
    type: 'package',
  },
  {
    id: 'pkg-smoked-fish',
    name: 'Smoked Fish Premium Box',
    tag: 'Premium',
    weight: '8kg Pack',
    category: 'Seafood',
    description:
      'Premium smoked mackerel and catfish, traditionally smoked - 8kg vacuum-sealed export pack',
    priceNaira: 800,
    image: IMAGES.driedSeafood,
    type: 'package',
  },
  {
    id: 'pkg-plantain-snacks',
    name: 'Plantain & Snacks Export Box',
    tag: 'Family Size',
    weight: '15kg Pack',
    category: 'Snacks',
    description:
      'Plantain flour, chin chin, and dried plantain chips - 15kg variety pack for fast dispatch',
    priceNaira: 1500,
    image: IMAGES.staplesGrains,
    type: 'package',
  },
  {
    id: 'pkg-ultimate-bundle',
    name: 'Ultimate Nigerian Foodstuff Bundle',
    tag: 'Best Value',
    weight: '50kg Mega Pack',
    category: 'Bundle',
    description:
      'Complete package: dried fish, palm oil, spices, garri, egusi, ogbono, and more - 50kg mega pack',
    priceNaira: 5000,
    image: IMAGES.palmOilSpices,
    type: 'package',
  },
];

export const DISH_FILTER_TABS: DishCategoryKey[] = [
  'All',
  'Soups & Swallows',
  'Rice & Grills',
  'Small Plates & Drinks',
];

export const DINING_MENU: DiningDish[] = [
  {
    id: 'dish-pounded-yam',
    name: 'Akure Pounded Yam & Egusi Royal',
    category: 'Soups & Swallows',
    spiceLevel: 'Medium Heat',
    prepTime: '20 mins',
    description:
      'Silky hand-pounded Ondo white yam served with toasted egusi melon seed soup, stockfish, smoked catfish, and braised beef.',
    priceNaira: 6500,
    image: IMAGES.heroFeast,
    type: 'dish',
  },
  {
    id: 'dish-party-jollof',
    name: 'Smoky Wood-Fired Party Jollof',
    category: 'Rice & Grills',
    spiceLevel: 'Mild Smoky',
    prepTime: '15 mins',
    description:
      'Long-grain parboiled rice simmered over open embers in roasted red pepper reduction, served with caramelized dodo and suya chicken.',
    priceNaira: 5800,
    image: IMAGES.jollofSuya,
    type: 'dish',
  },
  {
    id: 'dish-catfish-peppersoup',
    name: 'Akure Catfish Pepper Soup',
    category: 'Soups & Swallows',
    spiceLevel: 'Bold Spice',
    prepTime: '25 mins',
    description:
      'Fresh river catfish poached in aromatic uda, uziza leaf, and calabash nutmeg broth with boiled yam medallions.',
    priceNaira: 7200,
    image: IMAGES.heroFeast,
    type: 'dish',
  },
  {
    id: 'dish-beef-suya',
    name: 'Kilishi-Glazed Beef Suya Platter',
    category: 'Rice & Grills',
    spiceLevel: 'Spicy',
    prepTime: '18 mins',
    description:
      'Prime sirloin strips dusted in house-roasted yaji peanut spice, seared over hardwood charcoal with red onions and roasted plantain.',
    priceNaira: 4900,
    image: IMAGES.jollofSuya,
    type: 'dish',
  },
  {
    id: 'dish-ofada-ayamase',
    name: 'Local Ofada Rice & Ayamase Stew',
    category: 'Rice & Grills',
    spiceLevel: 'Medium Heat',
    prepTime: '20 mins',
    description:
      'Unpolished Ogun heirloom rice paired with green bell pepper designer sauce, iru locust beans, assorted meats, and boiled egg.',
    priceNaira: 6200,
    image: IMAGES.heroFeast,
    type: 'dish',
  },
  {
    id: 'dish-puff-puff-zobo',
    name: 'Spiced Puff-Puff & Zobo Flight',
    category: 'Small Plates & Drinks',
    spiceLevel: 'Sweet & Spiced',
    prepTime: '10 mins',
    description:
      'Warm golden nutmeg puff-puff bites served with ginger-pineapple hibiscus zobo chilled in stoneware.',
    priceNaira: 2800,
    image: IMAGES.jollofSuya,
    type: 'dish',
  },
];

export const GUEST_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Before switching to HTML Foods, half of our dried catfish parcels arrived crushed or stale. Their 5kg vacuum-sealed pack landed in Houston in 5 days smelling like fresh Akure market smoke.',
    author: 'Dr. Bukola Adeyemi',
    role: 'Consultant Pediatrician · Houston & Ibadan',
    orderDetail: '5kg Dried Fish & 25L Palm Oil Order',
  },
  {
    id: 'rev-2',
    quote:
      'We booked the Chef’s Tasting Table for our parents’ anniversary at Fonts Hall Complex. Chef Tunde served hand-pounded yam and egusi that reminded everyone of village festivals, with zero wait time.',
    author: 'Chukwuemeka Okafor',
    role: 'Principal Architect · Akure, Ondo State',
    orderDetail: 'Table Reservation · 8 Guests',
  },
  {
    id: 'rev-3',
    quote:
      'Whether ordering hot Party Jollof to our office in Victoria Island or restocking our family kitchen with the 50kg Ultimate Bundle, the packaging and flavor consistency are unmatched.',
    author: 'Folake Balogun-Wright',
    role: 'Operations Director · Lagos & London',
    orderDetail: '50kg Mega Pack · Quarterly Reorder',
  },
];

export const HERO_STATS = [
  { value: '100+', label: 'Products & Fresh Dishes' },
  { value: 'All 36 States', label: 'Worldwide Dispatch' },
  { value: '5,000+', label: 'Orders Shipped & Served' },
  { value: '4.9 / 5', label: 'Rating · Verified Guests' },
];

export interface TrustedCitySlide {
  id: string;
  title: string;
  regionLabel: string;
  headline: string;
  summary: string;
  metric: string;
  highlightOrder: string;
  image: string;
}

export const TRUSTED_CITIES: TrustedCitySlide[] = [
  {
    id: 'city-abuja',
    title: 'Trusted in Abuja',
    regionLabel: 'FCT · Wuse II, Maitama & Gwarinpa',
    headline: 'Next-day vacuum-sealed pantry boxes & executive platters',
    summary:
      'Households and corporate kitchens across Abuja rely on our cold-pressed red palm oil, dried river catfish, and bulk 50kg bundles delivered airtight from Ondo State.',
    metric: '1,400+ Abuja deliveries completed',
    highlightOrder: '25L Palm Oil & 5kg Dried Fish Bundle',
    image: IMAGES.palmOilSpices,
  },
  {
    id: 'city-akure',
    title: 'Trusted in Akure',
    regionLabel: 'Ondo State · Fonts Hall Complex Flagship',
    headline: 'Hand-pounded yam & wood-fired jollof straight from the hearth',
    summary:
      'Our flagship dining room on Akure-Ilesha Road serves fresh Ondo white yam, river catfish pepper soup, and same-hour hot meals across every neighborhood in Akure.',
    metric: '2,200+ Akure dine-in & local orders',
    highlightOrder: 'Akure Pounded Yam & Egusi Royal',
    image: IMAGES.akureDiningRoom,
  },
  {
    id: 'city-lagos',
    title: 'Trusted in Lagos',
    regionLabel: 'Victoria Island, Lekki & Ikeja',
    headline: 'Office party jollof spreads & quarterly family pantry restocks',
    summary:
      'From Victoria Island boardroom lunches to Lekki family kitchens, Lagos customers trust our consistent spice blends, smoked fish packs, and punctual dispatch.',
    metric: '1,800+ Lagos household & office reorders',
    highlightOrder: '50kg Ultimate Foodstuff Bundle & Party Jollof',
    image: IMAGES.jollofSuya,
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
