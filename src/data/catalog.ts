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
  heroFeast: '/catalog/hamper-vitali-holidays.jpeg',
  driedSeafood: '/catalog/hamper-peas-flakes.jpeg',
  palmOilSpices: '/catalog/hamper-cashew-open.jpeg',
  staplesGrains: '/catalog/hamper-vitali-rice.jpeg',
  jollofSuya: '/catalog/hamper-charminar-wicker.jpeg',
  akureDiningRoom: '/catalog/hamper-car-christmas.jpeg',
  giftTag: '/catalog/hamper-gift-tag.jpeg',
  blueBasin: '/catalog/hamper-blue-basin.jpeg',
  optionA: '/catalog/option-a.jpeg',
  optionB: '/catalog/option-b.jpeg',
  optionC: '/catalog/option-c.jpeg',
  optionD: '/catalog/option-d.jpeg',
  optionE: '/catalog/option-e.jpeg',
} as const;

export const FOOD_IMAGES = {
  diningInterior: '/src/assets/images/dining_akure_interior_1797016900924.jpg',
  heroOnlineFeast:
    'https://images.unsplash.com/photo-1665332195309-9d75071138f0?auto=format&fit=crop&w=1200&q=85',
  onlineJollofPlate:
    'https://images.unsplash.com/photo-1664993101841-036f189719b6?auto=format&fit=crop&w=1200&q=85',
  onlinePoundedYam:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Egusi_soup_with_pounded_yam_and_assorted_meats.jpg?width=1200',
  onlinePepperSoup:
    'https://commons.wikimedia.org/wiki/Special:FilePath/A_bowl_of_catfish_peppersoup.jpg?width=1200',
  onlineSuya:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Suya_with_pepper_sauce.jpg?width=1200',
  foodJollofTray: '/food/akure-jollof-tray.jpeg',
  foodSmallChops: '/food/small-chops-platter.jpeg',
  foodFriedRice: '/food/fried-rice-tray.jpeg',
  foodSpaghetti: '/food/stirfry-spaghetti.jpeg',
  foodRiceEfo: '/food/rice-efo-riro.jpeg',
} as const;

export type ExportCategoryKey =
  | 'All'
  | 'Hampers'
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
  photo: string;
  imageFit?: 'cover' | 'contain';
  itemsList?: string[];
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
    id: 'cat-hampers',
    name: 'Christmas Hampers',
    countLabel: '5 festive options',
    description: 'Wicker baskets wrapped in tulle — Options A to E for Christmas 2026',
    filterKey: 'Hampers',
    image: IMAGES.heroFeast,
  },
  {
    id: 'cat-staples',
    name: 'Staples & Grains',
    countLabel: 'Rice, oats & flakes',
    description: 'Basmati rice, cornflakes, rolled oats, and Golden Penny sugar',
    filterKey: 'Staples',
    image: IMAGES.staplesGrains,
  },
  {
    id: 'cat-oils',
    name: 'Oils & Spreads',
    countLabel: 'Pantry essentials',
    description: 'Laziz premium oil, chocolate spread, jam, and Vitali bread spread',
    filterKey: 'Oils',
    image: IMAGES.palmOilSpices,
  },
  {
    id: 'cat-bundles',
    name: 'Gift Baskets',
    countLabel: 'Ready to deliver',
    description: 'Hand-packed hampers with holiday tags, bows, and kitchen gifts',
    filterKey: 'Bundle',
    image: IMAGES.jollofSuya,
  },
];

export const EXPORT_FILTER_TABS: ExportCategoryKey[] = [
  'All',
  'Hampers',
  'Oils',
  'Staples',
  'Snacks',
  'Bundle',
];

export const PANTRY_PRODUCTS: PantryProduct[] = [
  {
    id: 'pkg-hamper-a',
    name: 'Christmas Hamper 2026 — Option A',
    tag: 'Flagship',
    weight: '32 essential items',
    category: 'Hampers',
    description:
      'Our grandest holiday basket: Checkers custard, cornflakes, Laziz 5L oil, Exeter corned beef, Heinz ketchup, a 16-piece dinner set, BP machine, and wooden kitchen utensils — worth ₦300,000.',
    priceNaira: 300000,
    image: IMAGES.optionA,
    photo: IMAGES.jollofSuya,
    imageFit: 'contain',
    itemsList: [
      'Checkers Custard 2kg',
      'Kitchen Towel',
      'Cookies',
      'Tomato Paste 1kg',
      'Rolled Oat 1kg',
      'Cashew Nut & Groundnut',
      'Chinchin',
      'Nestle Coffee Mate & Gold',
      'Peak Milk 400g & Milo 400g',
      'Laziz Premium Oil 5L',
      'Golden Penny Sugar',
      'Cornflakes & Chocolate Spread',
      'Jam & Heinz Ketchup',
      'Foil, Cling Film & Baking Paper',
      'Morning Fresh (Big)',
      'Pink Himalaya Salt & Knorr Cubes',
      'Sweet Corn, Green Pea & Baked Beans',
      'Exeter Corned Beef (Big)',
      'Gift: 16-Piece Dinner Set',
      'Gift: BP Machine + 6pc Wooden Utensils',
    ],
    type: 'package',
  },
  {
    id: 'pkg-hamper-b',
    name: 'Christmas Hamper 2026 — Option B',
    tag: 'Bestseller',
    weight: '32 festive items',
    category: 'Hampers',
    description:
      'A complete family hamper with custard, coffee, Milo, 5L oil, canned vegetables, baked beans, an 8-piece dinner set, BP machine, and kitchen napkin pack — worth ₦250,000.',
    priceNaira: 250000,
    image: IMAGES.optionB,
    photo: IMAGES.driedSeafood,
    imageFit: 'contain',
    itemsList: [
      'Checkers Custard 2kg',
      'Kitchen Towel & Napkin Pack',
      'Cookies & Chinchin',
      'Tomato Paste 1kg',
      'Rolled Oat 1kg',
      'Cashew Nut & Groundnut',
      'Nestle Coffee Mate & Gold',
      'Peak Milk 400g & Milo 400g',
      'Laziz Premium Oil 5L',
      'Golden Penny Sugar',
      'Cornflakes & Chocolate Spread',
      'Jam & Heinz Ketchup',
      'Foil, Cling Film & Baking Paper',
      'Morning Fresh (Big)',
      'Pink Himalaya Salt & Knorr Cubes',
      'Sweet Corn, Green Pea & Baked Beans',
      'Exeter Corned Beef (Big)',
      'Gift: 8-Piece Dinner Set',
      'Gift: BP Machine',
    ],
    type: 'package',
  },
  {
    id: 'pkg-hamper-c',
    name: 'Christmas Hamper 2026 — Option C',
    tag: 'Popular',
    weight: '19 curated items',
    category: 'Hampers',
    description:
      'Includes 5kg Basmati rice, Checkers custard, rolled oats, cashew, chin chin, Laziz 5L oil, an 8-piece dinner set, and BP machine — worth ₦200,000.',
    priceNaira: 200000,
    image: IMAGES.optionC,
    photo: IMAGES.staplesGrains,
    imageFit: 'contain',
    itemsList: [
      'Checkers Custard 2kg',
      'Kitchen Towel',
      'Cookies',
      'Basmati Rice 5kg',
      'Tomato Paste 500g',
      'Rolled Oat 1kg',
      'Cashew Nut & Groundnut',
      'Chinchin',
      'Nestle Coffee Mate & Gold',
      'Peak Milk 400g & Milo 400g',
      'Laziz Premium Oil 5L',
      'Golden Penny Sugar',
      'Cornflakes',
      'Chocolate Spread',
      'Gift: 8-Piece Dinner Set',
      'Gift: BP Machine',
    ],
    type: 'package',
  },
  {
    id: 'pkg-hamper-d',
    name: 'Christmas Hamper 2026 — Option D',
    tag: 'Family Gift',
    weight: '17 premium products',
    category: 'Hampers',
    description:
      'Seventeen thoughtful staples: custard, kitchen towel, cookies, tomato paste, oats, cashew, coffee, Milo, 5L oil, sugar, and a 6-piece dinner set — worth ₦150,000.',
    priceNaira: 150000,
    image: IMAGES.optionD,
    photo: IMAGES.akureDiningRoom,
    imageFit: 'contain',
    itemsList: [
      'Checkers Custard 2kg',
      'Kitchen Towel',
      'Cookies',
      'Tomato Paste 500g',
      'Rolled Oat 1kg',
      'Cashew Nut & Groundnut',
      'Chinchin',
      'Nestle Coffee Mate',
      'Nestle Coffee Gold',
      'Peak Milk 400g',
      'Milo 400g',
      'Laziz Premium Oil 5L',
      'Golden Penny Sugar',
      'Cornflakes',
      'Chocolate Spread',
      'Gift: 6-Piece Dinner Set',
    ],
    type: 'package',
  },
  {
    id: 'pkg-hamper-e',
    name: 'Christmas Hamper 2026 — Option E',
    tag: 'Sweet Start',
    weight: 'Joyful essentials',
    category: 'Hampers',
    description:
      'A warm starter hamper with custard, cookies, tomato paste, oat 400g, chin chin, milk, Milo, 3L oil, cornflakes, chocolate spread, and a 6-piece dinner set — worth ₦100,000.',
    priceNaira: 100000,
    image: IMAGES.optionE,
    photo: IMAGES.blueBasin,
    imageFit: 'contain',
    itemsList: [
      'Checkers Custard 2kg',
      'Kitchen Towel',
      'Cookies',
      'Tomato Paste 500g',
      'Oat 400g',
      'Chinchin',
      'Peak Milk 400g',
      'Milo 400g',
      'Laziz Oil 3 Litres',
      'Golden Penny Sugar',
      'Cornflakes',
      'Chocolate Spread',
      'Groundnut',
      'Gift: 6-Piece Dinner Set',
    ],
    type: 'package',
  },
  {
    id: 'pkg-wicker-cashew',
    name: 'Open Wicker Cashew Basket',
    tag: 'Ready Today',
    weight: 'Hand-packed hamper',
    category: 'Snacks',
    description:
      'Golden Penny cube sugar, Exeter corned beef, roasted cashews, chinchin jars, and Fun Snax cornflakes packed in a red-weave wicker basket — photographed fresh from dispatch.',
    priceNaira: 85000,
    image: IMAGES.palmOilSpices,
    photo: IMAGES.palmOilSpices,
    itemsList: [
      'Fun Snax Cornflakes',
      'Roasted Cashews & Peanuts',
      'Chinchin Snack Jar',
      'Exeter Corned Beef',
      'Golden Penny Cube Sugar',
      'Red-Weave Wicker Basket & Tulle Bow',
    ],
    type: 'package',
  },
  {
    id: 'pkg-vitali-rice',
    name: 'Basmati Rice & Spread Hamper',
    tag: 'Holiday Tag',
    weight: 'Wicker + tulle wrap',
    category: 'Staples',
    description:
      'India Gate basmati rice, Vitali bread spread, Fun Snax cornflakes, and pure cooking oil, tied with a Happy Holidays snowman tag and curling ribbon.',
    priceNaira: 120000,
    image: IMAGES.heroFeast,
    photo: IMAGES.staplesGrains,
    itemsList: [
      'India Gate Basmati Rice',
      'Vitali Bread Spread',
      'Fun Snax Cornflakes',
      'Pure Cooking Oil Bottle',
      'Festive Mug / Gift Box',
      'Snowman Happy Holidays Tag',
    ],
    type: 'package',
  },
  {
    id: 'pkg-charminar-gift',
    name: 'Charminar Signature Gift Basket',
    tag: 'Personal Note',
    weight: 'Named gift hamper',
    category: 'Bundle',
    description:
      'A named, hand-delivered basket with Charminar basmati rice, cornflakes, cooking oil, dinnerware box, and a handwritten To/From tag — wrapped in white tulle and a crimson bow.',
    priceNaira: 180000,
    image: IMAGES.jollofSuya,
    photo: IMAGES.giftTag,
    itemsList: [
      'Charminar Basmati Rice',
      'Fun Snax Cornflakes',
      'Cooking Oil & Beverage Bottle',
      'LS6 Dinnerware Gift Box',
      'Handwritten To/From Gift Card',
      'Tulle Wrap & Red Ribbon Bow',
    ],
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
    image: FOOD_IMAGES.onlinePoundedYam,
    type: 'dish',
  },
  {
    id: 'dish-party-jollof',
    name: 'Smoky Wood-Fired Party Jollof',
    category: 'Rice & Grills',
    spiceLevel: 'Mild Smoky',
    prepTime: '15 mins',
    description:
      'Long-grain parboiled rice simmered in roasted red pepper reduction with sweet carrots and green beans, served piping hot from our Akure kitchen.',
    priceNaira: 5800,
    image: FOOD_IMAGES.foodJollofTray,
    type: 'dish',
  },
  {
    id: 'dish-fried-rice',
    name: 'Special Akure Fried Rice & Diced Beef',
    category: 'Rice & Grills',
    spiceLevel: 'Mild Savory',
    prepTime: '18 mins',
    description:
      'Aromatic golden fried rice tossed with tender diced beef, sweet green peas, carrots, and green bell peppers in a generous takeaway tray.',
    priceNaira: 6200,
    image: FOOD_IMAGES.foodFriedRice,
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
    image: FOOD_IMAGES.onlinePepperSoup,
    type: 'dish',
  },
  {
    id: 'dish-beef-suya',
    name: 'Kilishi-Glazed Beef Suya & Peppered Meat',
    category: 'Rice & Grills',
    spiceLevel: 'Spicy',
    prepTime: '18 mins',
    description:
      'Char-grilled spicy beef cuts served with fresh red onion rings and smoky Akure ata din-din pepper sauce.',
    priceNaira: 4900,
    image: FOOD_IMAGES.onlineSuya,
    type: 'dish',
  },
  {
    id: 'dish-rice-efo-riro',
    name: 'Akure White Rice, Efo Riro & Peppered Beef',
    category: 'Soups & Swallows',
    spiceLevel: 'Medium Heat',
    prepTime: '20 mins',
    description:
      'Steamed long-grain white rice paired with rich Ondo efo riro leafy greens stewed in palm oil, locust beans, and slow-braised peppered beef.',
    priceNaira: 6000,
    image: FOOD_IMAGES.foodRiceEfo,
    type: 'dish',
  },
  {
    id: 'dish-stirfry-spaghetti',
    name: 'Peppered Chicken Stir-Fry Spaghetti',
    category: 'Rice & Grills',
    spiceLevel: 'Medium Spice',
    prepTime: '15 mins',
    description:
      'Al dente spaghetti wok-tossed with shredded roasted chicken, sweet carrots, green beans, and house pepper sauce.',
    priceNaira: 5200,
    image: FOOD_IMAGES.foodSpaghetti,
    type: 'dish',
  },
  {
    id: 'dish-small-chops',
    name: 'Akure Small Chops & Puff-Puff Platter',
    category: 'Small Plates & Drinks',
    spiceLevel: 'Sweet & Spiced',
    prepTime: '12 mins',
    description:
      'Twin tray of warm golden puff-puff alongside crispy samosas, spring rolls, and peppered chicken bites — sealed fresh for Akure delivery.',
    priceNaira: 4500,
    image: FOOD_IMAGES.foodSmallChops,
    type: 'dish',
  },
];

export const GUEST_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Before switching to HTML Chops, half of our dried catfish parcels arrived crushed or stale. Their 5kg vacuum-sealed pack landed in Houston in 5 days smelling like fresh Akure market smoke.',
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
      'Whether ordering hot Party Jollof and Small Chops to our office in Alagbaka, Akure or sending family hampers across Ondo State, the packaging and flavor consistency are unmatched.',
    author: 'Folake Balogun-Wright',
    role: 'Operations Director · Akure & London',
    orderDetail: 'Office Tray Platter & Hamper Reorder',
  },
];

export const HERO_STATS = [
  { value: '5', label: 'Christmas Hamper Options' },
  { value: 'All 36 States', label: 'Nationwide Gift Dispatch' },
  { value: '32', label: 'Items in Flagship Option A' },
  { value: '4.9 / 5', label: 'Rating · Verified Guests' },
];

export interface HamperGalleryItem {
  src: string;
  alt: string;
  caption: string;
  badge: string;
  story: string;
  featuredItems: string[];
  linkedProductId: string;
}

export const HAMPER_GALLERY: HamperGalleryItem[] = [
  {
    src: IMAGES.heroFeast,
    alt: 'Holiday wicker hamper with Vitali spread and India Gate rice',
    caption: 'Happy Holidays wrap',
    badge: 'Signature Wrap',
    story:
      'Wrapped in crisp white tulle with curling crimson ribbon and a cheerful snowman tag — packed with everyday breakfast and cooking favorites.',
    featuredItems: ['Vitali Bread Spread', 'India Gate Basmati', 'Fun Snax Cornflakes', 'Cooking Oil'],
    linkedProductId: 'pkg-vitali-rice',
  },
  {
    src: IMAGES.palmOilSpices,
    alt: 'Open wicker basket with cashews, Golden Penny sugar and cornflakes',
    caption: 'Cashew & sugar basket',
    badge: 'Packing Table',
    story:
      'Hand-arranged red-weave wicker basket loaded with crunchy chinchin jars, roasted nuts, Exeter corned beef, and Golden Penny cube sugar.',
    featuredItems: ['Roasted Cashews', 'Chinchin Jar', 'Exeter Corned Beef', 'Golden Penny Sugar'],
    linkedProductId: 'pkg-wicker-cashew',
  },
  {
    src: IMAGES.jollofSuya,
    alt: 'Named Charminar gift hamper with red bow and tulle',
    caption: 'Named gift basket',
    badge: 'Bespoke Bow',
    story:
      'A tall presentation hamper anchored by Charminar Basmati rice, dinnerware gift box, oil, and a personalized greeting card.',
    featuredItems: ['Charminar Basmati Rice', 'LS6 Dinnerware Box', 'Handwritten Card', 'Red Satin Bow'],
    linkedProductId: 'pkg-charminar-gift',
  },
  {
    src: IMAGES.akureDiningRoom,
    alt: 'Christmas hamper on a car boot ready for delivery',
    caption: 'Same-day dispatch',
    badge: 'Out for Delivery',
    story:
      'Fresh off our dispatch line and loaded for same-day local delivery — complete with Fashion LS6 tableware and canned pantry staples.',
    featuredItems: ['Fashion LS6 Set', 'Corn Flakes', 'Marrowfat Peas', 'Merry Christmas Tag'],
    linkedProductId: 'pkg-hamper-d',
  },
  {
    src: IMAGES.driedSeafood,
    alt: 'Close-up of cornflakes, green peas and fashion box hamper',
    caption: 'Packed with care',
    badge: 'Tulle Finish',
    story:
      'Every tin, cereal box, and dinnerware gift is cushioned upright inside the woven basket before being sealed in protective tulle.',
    featuredItems: ['Sweet Corn & Peas', 'Baked Beans', 'Corn Flakes', 'Fashion LS6 Box'],
    linkedProductId: 'pkg-hamper-b',
  },
  {
    src: IMAGES.staplesGrains,
    alt: 'Wicker hamper with Vitali spread, rice and snowman tag',
    caption: 'Basmati & spread',
    badge: 'Family Favorite',
    story:
      'Loaded with aged India Gate Basmati rice, Vitali bread spread, breakfast flakes, and golden oil — ready for holiday mornings.',
    featuredItems: ['India Gate Rice', 'Vitali Spread', 'Cornflakes', 'Snowman Gift Tag'],
    linkedProductId: 'pkg-vitali-rice',
  },
  {
    src: IMAGES.blueBasin,
    alt: 'Blue basin hamper with cornflakes and Golden Penny',
    caption: 'Family starter pack',
    badge: 'Reusable Basin',
    story:
      'Packed in a sturdy reusable household basin with cornflakes, Golden Penny sugar, cocoa beverages, peanuts, and a celebratory sparkling bottle.',
    featuredItems: ['Reusable Blue Basin', 'Fun Snax Cornflakes', 'Golden Penny Sugar', 'Sparkling Bottle'],
    linkedProductId: 'pkg-hamper-e',
  },
  {
    src: IMAGES.giftTag,
    alt: 'Handwritten hamper gift tag on a wicker basket',
    caption: 'Personal notes',
    badge: 'Handwritten Card',
    story:
      'Every corporate and family gift includes a custom handwritten To / From card tied neatly with red ribbon before dispatch.',
    featuredItems: ['Custom To/From Note', 'Vitali Spread', 'India Gate Rice', 'Wicker Weave'],
    linkedProductId: 'pkg-charminar-gift',
  },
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
    id: 'city-akure',
    title: 'Trusted in Akure',
    regionLabel: 'Ondo State · Fonts Hall Complex Flagship',
    headline: 'Hand-pounded yam, wood-fired jollof & fresh dining straight from the hearth',
    summary:
      'Our flagship dining room on Akure-Ilesha Road serves fresh Ondo white yam, river catfish pepper soup, small chops, and same-hour hot meals across every neighborhood in Akure.',
    metric: '2,200+ Akure dine-in & local orders',
    highlightOrder: 'Akure Pounded Yam & Egusi Royal',
    image: FOOD_IMAGES.diningInterior,
  },
  {
    id: 'city-alagbaka',
    title: 'Trusted in Alagbaka & FUTA',
    regionLabel: 'Akure Metro · Alagbaka, FUTA & Oba-Ile',
    headline: 'Office party jollof trays, fried rice & small chops delivered piping hot',
    summary:
      'From Alagbaka executive offices to FUTA campus celebrations and Oba-Ile family dinners, Akure locals trust our consistent spice blends, sealed meal trays, and punctual dispatch.',
    metric: '1,800+ Akure household & office reorders',
    highlightOrder: 'Smoky Party Jollof & Small Chops Platter',
    image: FOOD_IMAGES.foodJollofTray,
  },
  {
    id: 'city-abuja',
    title: 'Trusted Across Ondo & Abuja',
    regionLabel: 'Ondo Town, Owo & FCT Abuja Dispatch',
    headline: 'Next-day pantry boxes & festive Christmas 2026 hampers nationwide',
    summary:
      'Households across Ondo State and Abuja rely on our curated Christmas hampers, cold-pressed red palm oil, dried catfish, and bulk staples packed fresh in Akure.',
    metric: '1,400+ regional & Abuja deliveries',
    highlightOrder: 'Christmas Hamper Option A & Pantry Bundles',
    image: IMAGES.palmOilSpices,
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
