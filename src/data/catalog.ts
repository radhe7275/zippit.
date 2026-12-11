export interface DeliveryLocation {
  id: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  etaMinutes: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
}

export type ArtworkKey =
  | 'milk-toned'
  | 'milk-full'
  | 'bread-brown'
  | 'bread-sourdough'
  | 'eggs-farm'
  | 'paneer-fresh'
  | 'curd-tub'
  | 'butter-salted'
  | 'tomato-vine'
  | 'avocado-hass'
  | 'mango-alphonso'
  | 'spinach-baby'
  | 'coriander-fresh'
  | 'onion-red'
  | 'potato-gold'
  | 'banana-robusta'
  | 'chips-kettle'
  | 'makhana-roasted'
  | 'almonds-california'
  | 'nachos-cheese'
  | 'cola-sparkling'
  | 'orange-juice'
  | 'cold-brew'
  | 'coconut-water'
  | 'oats-rolled'
  | 'noodles-masala'
  | 'dark-chocolate'
  | 'icecream-vanilla'
  | 'cookies-choco'
  | 'filter-coffee'
  | 'green-tea'
  | 'basmati-rice'
  | 'chakki-atta'
  | 'mustard-oil'
  | 'tomato-ketchup'
  | 'peanut-butter'
  | 'baby-diapers'
  | 'vitamin-c'
  | 'herbal-balm'
  | 'dishwash-gel'
  | 'dog-kibble';

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: string;
  subcategory: string;
  artwork: ArtworkKey;
  etaMinutes: number;
  variants: ProductVariant[];
  highlights: string[];
  shelfLife: string;
  origin: string;
  featuredShelf?: string;
}

export interface Category {
  id: string;
  name: string;
  shortName: string;
  artwork: ArtworkKey;
  tint: string;
  bannerImage?: string;
  tagline: string;
  subcategories: string[];
}

export interface HomepageShelf {
  id: string;
  title: string;
  categoryId: string;
}

export const GENERATED_IMAGES = {
  heroFreshGrocery: '/src/assets/images/hero_fresh_grocery_1797017979188.jpg',
  promoPharmacy: '/src/assets/images/promo_pharmacy_wellness_1797017980336.jpg',
  promoPetCare: '/src/assets/images/promo_pet_essentials_1797017981138.jpg',
  promoBabyCare: '/src/assets/images/promo_baby_care_1797017981604.jpg',
  shelfDairy: '/src/assets/images/shelf_dairy_breakfast_1797017983185.jpg',
  shelfSnacks: '/src/assets/images/shelf_snacks_beverages_1797017983142.jpg',
} as const;

export const LOCATIONS: DeliveryLocation[] = [
  {
    id: 'del-cp',
    area: 'Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
    etaMinutes: 8,
  },
  {
    id: 'blr-indira',
    area: 'Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    etaMinutes: 9,
  },
  {
    id: 'mum-bandra',
    area: 'Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    etaMinutes: 8,
  },
  {
    id: 'ggn-cyber',
    area: 'DLF Cyber City',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    etaMinutes: 7,
  },
  {
    id: 'hyd-jubilee',
    area: 'Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500033',
    etaMinutes: 10,
  },
  {
    id: 'pun-kp',
    area: 'Koregaon Park',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    etaMinutes: 9,
  },
  {
    id: 'kol-salt',
    area: 'Salt Lake Sector V',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700091',
    etaMinutes: 11,
  },
  {
    id: 'chn-adyar',
    area: 'Adyar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600020',
    etaMinutes: 10,
  },
];

export const SEARCH_SUGGESTIONS = [
  'milk',
  'avocado',
  'brown bread',
  'kettle chips',
  'cold brew',
  'paneer',
  'alphonso mango',
  'dark chocolate',
  'basmati rice',
];

export const CATEGORIES: Category[] = [
  {
    id: 'vegetables-fruits',
    name: 'Vegetables & Fruits',
    shortName: 'Fruits & Veg',
    artwork: 'tomato-vine',
    tint: '#EFF9F2',
    tagline: 'Handpicked farm produce sorted every morning',
    subcategories: ['Fresh Vegetables', 'Seasonal Fruits', 'Exotic & Hydroponic', 'Herbs & Leafy'],
  },
  {
    id: 'dairy-breakfast',
    name: 'Dairy, Bread & Eggs',
    shortName: 'Dairy & Bread',
    artwork: 'milk-toned',
    tint: '#EEF5FF',
    bannerImage: GENERATED_IMAGES.shelfDairy,
    tagline: 'Chilled farm milk, artisan loaves, and fresh paneer in minutes',
    subcategories: ['Milk', 'Bread & Buns', 'Eggs', 'Paneer & Tofu', 'Curd & Butter'],
  },
  {
    id: 'munchies',
    name: 'Snacks & Munchies',
    shortName: 'Munchies',
    artwork: 'chips-kettle',
    tint: '#FFF6EA',
    bannerImage: GENERATED_IMAGES.shelfSnacks,
    tagline: 'Crisp kettle chips, roasted makhana, and dry-fruit trail mixes',
    subcategories: ['Chips & Crisps', 'Healthy Snacks', 'Nuts & Dry Fruits', 'Nachos & Dips'],
  },
  {
    id: 'cold-drinks',
    name: 'Cold Drinks & Juices',
    shortName: 'Cold Drinks',
    artwork: 'cola-sparkling',
    tint: '#EDF7FF',
    bannerImage: GENERATED_IMAGES.shelfSnacks,
    tagline: 'Chilled sparkling sodas, cold-pressed juices, and craft brews',
    subcategories: ['Soft Drinks', 'Fruit Juices', 'Cold Coffee', 'Tender Coconut'],
  },
  {
    id: 'breakfast-instant',
    name: 'Breakfast & Instant Food',
    shortName: 'Instant Food',
    artwork: 'oats-rolled',
    tint: '#FFF5EB',
    tagline: 'Quick morning oats, noodles, and ready-to-cook bowls',
    subcategories: ['Oats & Cereals', 'Noodles & Pasta'],
  },
  {
    id: 'sweet-tooth',
    name: 'Sweet Tooth',
    shortName: 'Sweet Tooth',
    artwork: 'dark-chocolate',
    tint: '#FDF0F4',
    tagline: 'Single-origin dark chocolate and small-batch ice creams',
    subcategories: ['Chocolates', 'Ice Cream & Frozen'],
  },
  {
    id: 'bakery-biscuits',
    name: 'Bakery & Biscuits',
    shortName: 'Bakery',
    artwork: 'cookies-choco',
    tint: '#FAF3E8',
    tagline: 'Warm-baked cookies, sourdough loaves, and tea-time bakes',
    subcategories: ['Cookies', 'Artisan Bread'],
  },
  {
    id: 'tea-coffee',
    name: 'Tea, Coffee & Health',
    shortName: 'Tea & Coffee',
    artwork: 'filter-coffee',
    tint: '#F5F1EC',
    tagline: 'South Indian filter roasts and Himalayan green tea',
    subcategories: ['Coffee', 'Green & Herbal Tea'],
  },
  {
    id: 'atta-rice-dal',
    name: 'Atta, Rice & Dal',
    shortName: 'Atta & Rice',
    artwork: 'basmati-rice',
    tint: '#FAF6E8',
    tagline: 'Aged long-grain basmati and stone-ground whole wheat atta',
    subcategories: ['Rice', 'Atta & Flours'],
  },
  {
    id: 'masala-oil',
    name: 'Masala, Oil & More',
    shortName: 'Oil & Masala',
    artwork: 'mustard-oil',
    tint: '#FFF8E6',
    tagline: 'Cold-pressed cooking oils and whole aromatic spices',
    subcategories: ['Cooking Oils'],
  },
  {
    id: 'sauces-spreads',
    name: 'Sauces & Spreads',
    shortName: 'Spreads',
    artwork: 'peanut-butter',
    tint: '#FEF2EE',
    tagline: 'High-protein nut butters and vine-ripened tomato sauces',
    subcategories: ['Ketchup & Sauces', 'Nut Butters'],
  },
  {
    id: 'organic-healthy',
    name: 'Organic & Healthy',
    shortName: 'Organic',
    artwork: 'avocado-hass',
    tint: '#ECF9F1',
    tagline: 'Clean-label superfoods, Hass avocados, and wholesome staples',
    subcategories: ['Superfoods', 'Organic Produce'],
  },
  {
    id: 'baby-care',
    name: 'Baby Care',
    shortName: 'Baby Care',
    artwork: 'baby-diapers',
    tint: '#EDF6FF',
    bannerImage: GENERATED_IMAGES.promoBabyCare,
    tagline: 'Ultra-soft breathable diapers and gentle skin essentials',
    subcategories: ['Diapers & Wipes'],
  },
  {
    id: 'pharma-wellness',
    name: 'Pharma & Wellness',
    shortName: 'Pharmacy',
    artwork: 'vitamin-c',
    tint: '#E9F7F3',
    bannerImage: GENERATED_IMAGES.promoPharmacy,
    tagline: 'Daily immunity vitamins, balms, and home wellness staples',
    subcategories: ['Vitamins & Immunity', 'Pain & Cold Relief'],
  },
  {
    id: 'cleaning-essentials',
    name: 'Cleaning Essentials',
    shortName: 'Cleaning',
    artwork: 'dishwash-gel',
    tint: '#EDF7FA',
    tagline: 'Plant-derived dish gels and sparkling home care liquids',
    subcategories: ['Dishwashing'],
  },
  {
    id: 'pet-care',
    name: 'Pet Care',
    shortName: 'Pet Care',
    artwork: 'dog-kibble',
    tint: '#FFF3E6',
    bannerImage: GENERATED_IMAGES.promoPetCare,
    tagline: 'Nutritious kibble and daily treats delivered fast for furry friends',
    subcategories: ['Dog Food'],
  },
];

export const HOMEPAGE_SHELVES: HomepageShelf[] = [
  {
    id: 'dairy',
    title: 'Dairy, Bread & Eggs',
    categoryId: 'dairy-breakfast',
  },
  {
    id: 'produce',
    title: 'Fresh Vegetables & Fruits',
    categoryId: 'vegetables-fruits',
  },
  {
    id: 'snacks',
    title: 'Snacks & Munchies',
    categoryId: 'munchies',
  },
  {
    id: 'drinks',
    title: 'Cold Drinks & Juices',
    categoryId: 'cold-drinks',
  },
  {
    id: 'pantry',
    title: 'Pantry & Daily Essentials',
    categoryId: 'atta-rice-dal',
  },
];

export const PRODUCTS: Product[] = [
  // Dairy, Bread & Eggs
  {
    id: 'farmpure-toned-milk',
    name: 'FarmPure Taaza Toned Fresh Milk',
    brand: 'FarmPure Dairy',
    categoryId: 'dairy-breakfast',
    subcategory: 'Milk',
    artwork: 'milk-toned',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '500ml', label: '500 ml', price: 29, mrp: 30 },
      { id: '1l', label: '1 L', price: 56, mrp: 60 },
    ],
    highlights: ['Pasteurized & homogenized fresh toned milk', '3.0% milk fat, zero preservatives', 'Cold-chain delivered at 4°C'],
    shelfLife: '2 days from packaging',
    origin: 'India',
  },
  {
    id: 'farmpure-gold-milk',
    name: 'FarmPure Gold Full Cream Milk',
    brand: 'FarmPure Dairy',
    categoryId: 'dairy-breakfast',
    subcategory: 'Milk',
    artwork: 'milk-full',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '500ml', label: '500 ml', price: 34, mrp: 35 },
      { id: '1l', label: '1 L', price: 66, mrp: 70 },
    ],
    highlights: ['Rich 6.0% milk fat ideal for tea, desserts & homemade curd', 'Sourced from single-origin dairy cooperatives'],
    shelfLife: '2 days from packaging',
    origin: 'India',
  },
  {
    id: 'hearth-brown-bread',
    name: 'HearthCraft 100% Whole Wheat Brown Bread',
    brand: 'HearthCraft Bakehouse',
    categoryId: 'dairy-breakfast',
    subcategory: 'Bread & Buns',
    artwork: 'bread-brown',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '400g', label: '400 g', price: 52, mrp: 58 },
      { id: '700g', label: '700 g (Family)', price: 86, mrp: 95 },
    ],
    highlights: ['Zero maida, baked with stone-milled whole wheat', 'Soft everyday slices rich in dietary fiber'],
    shelfLife: '5 days',
    origin: 'India',
  },
  {
    id: 'meadow-brown-eggs',
    name: 'MeadowNest Free-Range Brown Eggs',
    brand: 'MeadowNest Farms',
    categoryId: 'dairy-breakfast',
    subcategory: 'Eggs',
    artwork: 'eggs-farm',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '6pcs', label: '6 pieces', price: 84, mrp: 95 },
      { id: '12pcs', label: '12 pieces', price: 159, mrp: 185 },
    ],
    highlights: ['UV-sanitized, antibiotic-free farm eggs', 'High natural protein and golden yolks'],
    shelfLife: '14 days refrigerated',
    origin: 'India',
  },
  {
    id: 'malai-fresh-paneer',
    name: 'FarmPure Malai Fresh Soft Paneer',
    brand: 'FarmPure Dairy',
    categoryId: 'dairy-breakfast',
    subcategory: 'Paneer & Tofu',
    artwork: 'paneer-fresh',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '200g', label: '200 g', price: 92, mrp: 105 },
      { id: '500g', label: '500 g', price: 218, mrp: 245 },
    ],
    highlights: ['Extra-soft creamy texture made from buffalo milk', '18g protein per 100g serving'],
    shelfLife: '12 days chilled',
    origin: 'India',
  },
  {
    id: 'velvet-greek-curd',
    name: 'FarmPure Classic Thick Dahi Tub',
    brand: 'FarmPure Dairy',
    categoryId: 'dairy-breakfast',
    subcategory: 'Curd & Butter',
    artwork: 'curd-tub',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '400g', label: '400 g', price: 48, mrp: 52 },
      { id: '1kg', label: '1 kg', price: 108, mrp: 120 },
    ],
    highlights: ['Naturally set thick probiotic curd', 'No added starch or stabilizers'],
    shelfLife: '10 days refrigerated',
    origin: 'India',
  },
  {
    id: 'golden-salted-butter',
    name: 'FarmPure Pasteurised Salted Table Butter',
    brand: 'FarmPure Dairy',
    categoryId: 'dairy-breakfast',
    subcategory: 'Curd & Butter',
    artwork: 'butter-salted',
    etaMinutes: 8,
    featuredShelf: 'dairy',
    variants: [
      { id: '100g', label: '100 g', price: 58, mrp: 62 },
      { id: '500g', label: '500 g', price: 275, mrp: 295 },
    ],
    highlights: ['Churned from fresh cream with balanced sea salt', 'Rich aroma for toast, parathas, and baking'],
    shelfLife: '9 months refrigerated',
    origin: 'India',
  },

  // Fresh Vegetables & Fruits
  {
    id: 'vine-red-tomatoes',
    name: 'Hybrid Farm Fresh Red Tomatoes',
    brand: 'Zippit Fresh',
    categoryId: 'vegetables-fruits',
    subcategory: 'Fresh Vegetables',
    artwork: 'tomato-vine',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [
      { id: '500g', label: '500 g', price: 32, mrp: 42 },
      { id: '1kg', label: '1 kg', price: 60, mrp: 80 },
    ],
    highlights: ['Firm, juicy vine-ripened tomatoes sourced daily', 'Hand-sorted for zero bruising'],
    shelfLife: '4 days',
    origin: 'Karnataka, India',
  },
  {
    id: 'hass-avocado-imported',
    name: 'Imported Hass Avocado (Ready to Eat)',
    brand: 'Zippit Exotic',
    categoryId: 'vegetables-fruits',
    subcategory: 'Exotic & Hydroponic',
    artwork: 'avocado-hass',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [
      { id: '1pc', label: '1 piece (180–220 g)', price: 129, mrp: 165 },
      { id: '2pcs', label: 'Pack of 2', price: 245, mrp: 320 },
    ],
    highlights: ['Creamy nutty texture, rich in heart-healthy fats', 'Carefully ripened for toast and guacamole'],
    shelfLife: '3 days',
    origin: 'Tanzania / Peru',
  },
  {
    id: 'ratnagiri-alphonso-mango',
    name: 'Ratnagiri Alphonso Sweet Mangoes',
    brand: 'Zippit Orchards',
    categoryId: 'vegetables-fruits',
    subcategory: 'Seasonal Fruits',
    artwork: 'mango-alphonso',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [
      { id: '2pcs', label: '2 pieces (500 g)', price: 239, mrp: 290 },
      { id: '6pcs', label: 'Box of 6 (1.5 kg)', price: 689, mrp: 840 },
    ],
    highlights: ['Carbide-free naturally ripened GI-tagged orchard mangoes', 'Intense floral aroma and saffron pulp'],
    shelfLife: '4 days',
    origin: 'Maharashtra, India',
  },
  {
    id: 'hydroponic-baby-spinach',
    name: 'Hydroponic Baby Spinach (Palak)',
    brand: 'Zippit Fresh',
    categoryId: 'vegetables-fruits',
    subcategory: 'Herbs & Leafy',
    artwork: 'spinach-baby',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [{ id: '200g', label: '200 g', price: 45, mrp: 58 }],
    highlights: ['Pesticide-free soil-less grown tender leaves', 'Triple-washed and ready for salads or smoothies'],
    shelfLife: '3 days chilled',
    origin: 'India',
  },
  {
    id: 'fresh-coriander-bunch',
    name: 'Fresh Aromatic Coriander Leaves (Dhania)',
    brand: 'Zippit Fresh',
    categoryId: 'vegetables-fruits',
    subcategory: 'Herbs & Leafy',
    artwork: 'coriander-fresh',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [{ id: '100g', label: '100 g', price: 18, mrp: 25 }],
    highlights: ['Crisp, fragrant green stems harvested at dawn', 'Packed in breathable moisture-lock sleeve'],
    shelfLife: '3 days chilled',
    origin: 'India',
  },
  {
    id: 'nashik-red-onion',
    name: 'Nashik Fresh Red Onions (Pyaaz)',
    brand: 'Zippit Fresh',
    categoryId: 'vegetables-fruits',
    subcategory: 'Fresh Vegetables',
    artwork: 'onion-red',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [
      { id: '1kg', label: '1 kg', price: 44, mrp: 56 },
      { id: '2kg', label: '2 kg', price: 84, mrp: 110 },
    ],
    highlights: ['Medium-sized crisp Nashik onions with sweet-pungent bite', 'Clean dry outer skins'],
    shelfLife: '14 days in cool dry place',
    origin: 'Nashik, India',
  },
  {
    id: 'robusta-fresh-banana',
    name: 'Fresh Robusta Sweet Bananas',
    brand: 'Zippit Fresh',
    categoryId: 'vegetables-fruits',
    subcategory: 'Seasonal Fruits',
    artwork: 'banana-robusta',
    etaMinutes: 8,
    featuredShelf: 'produce',
    variants: [{ id: '500g', label: '4 pieces (500 g)', price: 39, mrp: 48 }],
    highlights: ['Naturally sweet energy-rich everyday bananas', 'Balanced ripeness for immediate snacking'],
    shelfLife: '3 days',
    origin: 'Tamil Nadu, India',
  },

  // Snacks & Munchies
  {
    id: 'crunchcraft-kettle-chips',
    name: 'CrunchCraft Sea Salt & Pepper Kettle Chips',
    brand: 'CrunchCraft',
    categoryId: 'munchies',
    subcategory: 'Chips & Crisps',
    artwork: 'chips-kettle',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [
      { id: '115g', label: '115 g', price: 89, mrp: 99 },
      { id: '200g', label: '200 g (Party Pack)', price: 149, mrp: 170 },
    ],
    highlights: ['Small-batch slow-cooked thick potato slices', 'Cooked in 100% sunflower oil, no artificial flavors'],
    shelfLife: '6 months',
    origin: 'India',
  },
  {
    id: 'popwell-peri-makhana',
    name: 'PopWell Peri-Peri Roasted Foxnuts (Makhana)',
    brand: 'PopWell',
    categoryId: 'munchies',
    subcategory: 'Healthy Snacks',
    artwork: 'makhana-roasted',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [{ id: '85g', label: '85 g', price: 115, mrp: 140 }],
    highlights: ['Slow-roasted in olive oil, never deep-fried', 'Gluten-free crunchy evening snack under 120 kcal/serve'],
    shelfLife: '6 months',
    origin: 'Bihar, India',
  },
  {
    id: 'nutvalley-california-almonds',
    name: 'NutValley Roasted & Salted California Almonds',
    brand: 'NutValley',
    categoryId: 'munchies',
    subcategory: 'Nuts & Dry Fruits',
    artwork: 'almonds-california',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [
      { id: '200g', label: '200 g', price: 249, mrp: 310 },
      { id: '500g', label: '500 g', price: 589, mrp: 720 },
    ],
    highlights: ['Whole jumbo-grade California almonds', 'Lightly Himalayan-salted & vacuum sealed for crunch'],
    shelfLife: '9 months',
    origin: 'USA (Packed in India)',
  },
  {
    id: 'crunchcraft-jalapeno-nachos',
    name: 'CrunchCraft Jalapeño & Cheese Corn Nachos',
    brand: 'CrunchCraft',
    categoryId: 'munchies',
    subcategory: 'Nachos & Dips',
    artwork: 'nachos-cheese',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [{ id: '150g', label: '150 g', price: 95, mrp: 110 }],
    highlights: ['Stone-ground non-GMO yellow corn tortillas', 'Bold aged cheddar & zesty jalapeño seasoning'],
    shelfLife: '6 months',
    origin: 'India',
  },
  {
    id: 'cocoa-70-dark-bar',
    name: 'CacaoOrigin 70% Single-Origin Dark Chocolate',
    brand: 'CacaoOrigin',
    categoryId: 'sweet-tooth',
    subcategory: 'Chocolates',
    artwork: 'dark-chocolate',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [{ id: '80g', label: '80 g', price: 165, mrp: 195 }],
    highlights: ['Crafted from Idukki estate cacao beans', 'Pure cocoa butter, zero vegetable fat'],
    shelfLife: '12 months',
    origin: 'Kerala, India',
  },
  {
    id: 'hearth-choco-cookies',
    name: 'HearthCraft Belgian Dark Choco Chunk Cookies',
    brand: 'HearthCraft Bakehouse',
    categoryId: 'bakery-biscuits',
    subcategory: 'Cookies',
    artwork: 'cookies-choco',
    etaMinutes: 8,
    featuredShelf: 'snacks',
    variants: [{ id: '180g', label: '180 g', price: 119, mrp: 135 }],
    highlights: ['Baked with real butter and 28% dark chocolate chunks', 'Crisp edges with chewy center'],
    shelfLife: '4 months',
    origin: 'India',
  },

  // Cold Drinks & Juices
  {
    id: 'fizzpop-sparkling-citrus',
    name: 'FizzPop Chilled Sparkling Citrus Soda (Can)',
    brand: 'FizzPop Beverages',
    categoryId: 'cold-drinks',
    subcategory: 'Soft Drinks',
    artwork: 'cola-sparkling',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [
      { id: '330ml', label: '330 ml', price: 40, mrp: 45 },
      { id: 'pack6', label: 'Pack of 6 × 330 ml', price: 215, mrp: 270 },
    ],
    highlights: ['Delivered chilled from dark-store coolers', 'Crisp natural lime-orange sparkle'],
    shelfLife: '9 months',
    origin: 'India',
  },
  {
    id: 'orchard-cold-orange',
    name: 'OrchardPress 100% Cold-Pressed Valencia Orange',
    brand: 'OrchardPress',
    categoryId: 'cold-drinks',
    subcategory: 'Fruit Juices',
    artwork: 'orange-juice',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [
      { id: '250ml', label: '250 ml', price: 95, mrp: 110 },
      { id: '1l', label: '1 L', price: 289, mrp: 340 },
    ],
    highlights: ['Zero added sugar, water, or preservatives', 'Cold-pressed from 4 Valencia oranges per bottle'],
    shelfLife: '21 days chilled',
    origin: 'India',
  },
  {
    id: 'roastlab-iced-coldbrew',
    name: 'RoastLab Hazelnut Iced Cold Brew Coffee',
    brand: 'RoastLab',
    categoryId: 'cold-drinks',
    subcategory: 'Cold Coffee',
    artwork: 'cold-brew',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [{ id: '250ml', label: '250 ml', price: 105, mrp: 125 }],
    highlights: ['18-hour slow-steeped Chikmagalur Arabica', 'Smooth low-acid caffeine kick ready to drink'],
    shelfLife: '6 months',
    origin: 'Karnataka, India',
  },
  {
    id: 'tropic-tender-coconut',
    name: 'TropicSip 100% Natural Tender Coconut Water',
    brand: 'TropicSip',
    categoryId: 'cold-drinks',
    subcategory: 'Tender Coconut',
    artwork: 'coconut-water',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [
      { id: '200ml', label: '200 ml', price: 48, mrp: 55 },
      { id: '1l', label: '1 L', price: 165, mrp: 195 },
    ],
    highlights: ['Packed with natural electrolytes and potassium', 'No concentrate or artificial sweeteners'],
    shelfLife: '9 months',
    origin: 'Pollachi, India',
  },
  {
    id: 'vanilla-bean-gelato',
    name: 'CreameryCo Madagascar Vanilla Bean Ice Cream',
    brand: 'CreameryCo',
    categoryId: 'sweet-tooth',
    subcategory: 'Ice Cream & Frozen',
    artwork: 'icecream-vanilla',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [{ id: '500ml', label: '500 ml Tub', price: 265, mrp: 310 }],
    highlights: ['Made with fresh cream & real vanilla bean specks', 'Delivered in insulated thermal freeze pouches'],
    shelfLife: '12 months frozen',
    origin: 'India',
  },
  {
    id: 'roastlab-filter-coffee',
    name: 'RoastLab Authentic South Indian Filter Coffee',
    brand: 'RoastLab',
    categoryId: 'tea-coffee',
    subcategory: 'Coffee',
    artwork: 'filter-coffee',
    etaMinutes: 8,
    featuredShelf: 'drinks',
    variants: [{ id: '250g', label: '250 g', price: 195, mrp: 230 }],
    highlights: ['80% Arabica & 20% premium chicory blend', 'Rich aromatic morning decoction'],
    shelfLife: '9 months',
    origin: 'Chikmagalur, India',
  },

  // Pantry & Daily Essentials
  {
    id: 'royalgrain-basmati-rice',
    name: 'RoyalGrain 2-Year Aged Classic Basmati Rice',
    brand: 'RoyalGrain',
    categoryId: 'atta-rice-dal',
    subcategory: 'Rice',
    artwork: 'basmati-rice',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [
      { id: '1kg', label: '1 kg', price: 158, mrp: 185 },
      { id: '5kg', label: '5 kg', price: 725, mrp: 860 },
    ],
    highlights: ['Extra-long slender grains that triple on cooking', 'Ideal for biryani and aromatic pulao'],
    shelfLife: '24 months',
    origin: 'Haryana, India',
  },
  {
    id: 'royalgrain-chakki-atta',
    name: 'RoyalGrain Sharbati Whole Wheat Chakki Atta',
    brand: 'RoyalGrain',
    categoryId: 'atta-rice-dal',
    subcategory: 'Atta & Flours',
    artwork: 'chakki-atta',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [
      { id: '5kg', label: '5 kg', price: 249, mrp: 295 },
      { id: '10kg', label: '10 kg', price: 479, mrp: 565 },
    ],
    highlights: ['100% MP Sharbati wheat for soft phulkas all day', 'Stone-milled to preserve natural bran'],
    shelfLife: '4 months',
    origin: 'Madhya Pradesh, India',
  },
  {
    id: 'kachi-mustard-oil',
    name: 'PurePress Cold-Pressed Kachi Ghani Mustard Oil',
    brand: 'PurePress',
    categoryId: 'masala-oil',
    subcategory: 'Cooking Oils',
    artwork: 'mustard-oil',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [{ id: '1l', label: '1 L Bottle', price: 179, mrp: 215 }],
    highlights: ['Wood-pressed single extraction with natural pungency', 'Rich in Omega-3 fatty acids'],
    shelfLife: '12 months',
    origin: 'Rajasthan, India',
  },
  {
    id: 'morning-rolled-oats',
    name: 'WholeBowl High-Fiber Jumbo Rolled Oats',
    brand: 'WholeBowl',
    categoryId: 'breakfast-instant',
    subcategory: 'Oats & Cereals',
    artwork: 'oats-rolled',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [
      { id: '500g', label: '500 g', price: 135, mrp: 160 },
      { id: '1kg', label: '1 kg', price: 249, mrp: 299 },
    ],
    highlights: ['100% wholegrain Australian rolled oats', 'Zero added sugar, cooks in 3 minutes'],
    shelfLife: '12 months',
    origin: 'Australia (Packed in India)',
  },
  {
    id: 'quickwok-masala-noodles',
    name: 'QuickWok 2-Minute Classic Masala Noodles',
    brand: 'QuickWok',
    categoryId: 'breakfast-instant',
    subcategory: 'Noodles & Pasta',
    artwork: 'noodles-masala',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [{ id: 'pack4', label: 'Pack of 4 (280 g)', price: 56, mrp: 60 }],
    highlights: ['Aromatic spice tastemaker with roasted cumin & coriander', 'Ready in 2 minutes'],
    shelfLife: '9 months',
    origin: 'India',
  },
  {
    id: 'nutvalley-peanut-butter',
    name: 'NutValley Crunchy Unsweetened Peanut Butter',
    brand: 'NutValley',
    categoryId: 'sauces-spreads',
    subcategory: 'Nut Butters',
    artwork: 'peanut-butter',
    etaMinutes: 8,
    featuredShelf: 'pantry',
    variants: [{ id: '510g', label: '510 g Jar', price: 215, mrp: 265 }],
    highlights: ['30g natural protein per 100g', 'Made solely from slow-roasted peanuts, zero palm oil'],
    shelfLife: '12 months',
    origin: 'India',
  },

  // Additional categories (Pharmacy, Baby Care, Pet Care, Cleaning, Tea, Organic, Sauces, Bakery)
  {
    id: 'careplus-vitamin-c',
    name: 'CarePlus Vitamin C + Zinc Immunity Tablets',
    brand: 'CarePlus Wellness',
    categoryId: 'pharma-wellness',
    subcategory: 'Vitamins & Immunity',
    artwork: 'vitamin-c',
    etaMinutes: 8,
    variants: [{ id: '60tabs', label: '60 Tablets', price: 245, mrp: 299 }],
    highlights: ['1000mg natural amla Vitamin C with elemental Zinc', 'Gentle orange effervescent daily formula'],
    shelfLife: '18 months',
    origin: 'India',
  },
  {
    id: 'careplus-herbal-balm',
    name: 'CarePlus Fast-Relief Eucalyptus & Mint Balm',
    brand: 'CarePlus Wellness',
    categoryId: 'pharma-wellness',
    subcategory: 'Pain & Cold Relief',
    artwork: 'herbal-balm',
    etaMinutes: 8,
    variants: [{ id: '45ml', label: '45 ml Jar', price: 135, mrp: 150 }],
    highlights: ['Soothing menthol, wintergreen & eucalyptus oil blend', 'Fast relief from headaches and nasal congestion'],
    shelfLife: '36 months',
    origin: 'India',
  },
  {
    id: 'cloudsoft-baby-diapers',
    name: 'CloudSoft Organic Cotton Baby Diaper Pants (M)',
    brand: 'CloudSoft Baby',
    categoryId: 'baby-care',
    subcategory: 'Diapers & Wipes',
    artwork: 'baby-diapers',
    etaMinutes: 8,
    variants: [
      { id: '24pcs', label: '24 Pants (Medium)', price: 349, mrp: 425 },
      { id: '48pcs', label: '48 Pants (Medium)', price: 649, mrp: 799 },
    ],
    highlights: ['12-hour overnight absorption with wetness indicator', 'Dermatologically tested chlorine-free cotton'],
    shelfLife: '36 months',
    origin: 'India',
  },
  {
    id: 'pawsome-adult-kibble',
    name: 'Pawsome Chicken & Brown Rice Adult Dog Food',
    brand: 'Pawsome Nutrition',
    categoryId: 'pet-care',
    subcategory: 'Dog Food',
    artwork: 'dog-kibble',
    etaMinutes: 8,
    variants: [
      { id: '1.2kg', label: '1.2 kg Pack', price: 425, mrp: 495 },
      { id: '3kg', label: '3 kg Pack', price: 965, mrp: 1150 },
    ],
    highlights: ['Real chicken protein with Omega-6 for glossy coat', 'Balanced prebiotics for gentle digestion'],
    shelfLife: '18 months',
    origin: 'India',
  },
  {
    id: 'sparkle-lime-dishwash',
    name: 'SparklePure Plant-Based Lime Dishwash Gel',
    brand: 'SparklePure Home',
    categoryId: 'cleaning-essentials',
    subcategory: 'Dishwashing',
    artwork: 'dishwash-gel',
    etaMinutes: 8,
    variants: [{ id: '750ml', label: '750 ml Bottle', price: 169, mrp: 199 }],
    highlights: ['Cuts tough grease with natural lemon extract', 'pH-neutral formula gentle on hands'],
    shelfLife: '24 months',
    origin: 'India',
  },
  {
    id: 'himalayan-green-tea',
    name: 'LeafValley Himalayan Whole-Leaf Green Tea',
    brand: 'LeafValley',
    categoryId: 'tea-coffee',
    subcategory: 'Green & Herbal Tea',
    artwork: 'green-tea',
    etaMinutes: 8,
    variants: [{ id: '25bags', label: '25 Pyramid Bags', price: 175, mrp: 210 }],
    highlights: ['First-flush Kangra Valley tender green tea leaves', 'Delicate floral finish with zero bitterness'],
    shelfLife: '18 months',
    origin: 'Himachal Pradesh, India',
  },
  {
    id: 'vine-tomato-ketchup',
    name: 'OrchardPress Fresh Vine Tomato Ketchup',
    brand: 'OrchardPress',
    categoryId: 'sauces-spreads',
    subcategory: 'Ketchup & Sauces',
    artwork: 'tomato-ketchup',
    etaMinutes: 8,
    variants: [{ id: '500g', label: '500 g Squeeze', price: 112, mrp: 130 }],
    highlights: ['Made from 100% real vine tomatoes, no corn syrup', 'Rich tangy flavor for fries and sandwiches'],
    shelfLife: '12 months',
    origin: 'India',
  },
  {
    id: 'hearth-sourdough-loaf',
    name: 'HearthCraft Artisan Country Sourdough Loaf',
    brand: 'HearthCraft Bakehouse',
    categoryId: 'bakery-biscuits',
    subcategory: 'Artisan Bread',
    artwork: 'bread-sourdough',
    etaMinutes: 8,
    variants: [{ id: '450g', label: '450 g Sliced', price: 165, mrp: 190 }],
    highlights: ['36-hour naturally fermented wild yeast starter', 'Crackling golden crust and airy open crumb'],
    shelfLife: '4 days',
    origin: 'India',
  },
  {
    id: 'organic-hass-combo',
    name: 'Zippit Organic Baby Potatoes (Farm Direct)',
    brand: 'Zippit Organic',
    categoryId: 'organic-healthy',
    subcategory: 'Organic Produce',
    artwork: 'potato-gold',
    etaMinutes: 8,
    variants: [{ id: '500g', label: '500 g', price: 54, mrp: 68 }],
    highlights: ['Certified organic thin-skinned golden baby potatoes', 'Ideal for roasting, dum aloo, and air-frying'],
    shelfLife: '7 days',
    origin: 'India',
  },
];
