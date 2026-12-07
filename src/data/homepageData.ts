export type ProductBadge = 'New' | 'In Stock' | 'Out of Stock' | 'Sale';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  price: string;
  numericPrice: number;
  badge: ProductBadge;
  inStock: boolean;
  image: string;
  galleryImages?: string[];
  section: string;
  brand?: string;
  sku?: string;
  originalPrice?: string;
  discountBadge?: string;
  websiteCategory?: string;
  description?: string;
  summaryBullets?: string[];
  specs?: ProductSpec[];
  productUrl?: string;
  imageFit?: 'cover' | 'contain';
}

export interface CategoryItem {
  id: string;
  name: string;
  image: string;
  listingCategory?: string;
}

export interface PromoBannerSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface BrandItem {
  id: string;
  name: string;
  image?: string;
}

// ============================================================================
// OPTION 2 — 100% ORIGINAL CONTENT FROM HTTPS://WWW.MASTERPRODUCTIONSBH.COM/
// ============================================================================

export const OPTION2_HERO_SLIDES = [
  {
    id: 'zotac-rtx-50',
    title: 'ZOTAC Gaming GeForce RTX 50 Series — Unleash the Beast!',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/220/1ST_optimized_300-1600x567.jpg',
    bgClass: 'bg-[#0D0E12]',
    targetCategory: 'Computer Parts' as const,
  },
  {
    id: 'flooss-bnpl',
    title: 'Master Your Game — Buy Now Pay Later with Flooss',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/114/FLOOSSBANNER1-1600x567.jpg',
    bgClass: 'bg-white',
    targetCategory: 'Ready PC & Offers' as const,
  },
  {
    id: 'new-monitors',
    title: 'New Arrival Gaming Monitors — Visualize Your Victory',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/114/NEWARRIVALMONITOR20241WEB11-1600x567.jpg',
    bgClass: 'bg-white',
    targetCategory: 'Monitor' as const,
  },
  {
    id: 'samsung-monitors',
    title: 'Samsung Monitors at Master Productions',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/123/SAMSUNG%20BANNER%201-1600x567.jpg',
    bgClass: 'bg-white',
    targetCategory: 'Monitor' as const,
  },
  {
    id: 'dxracer-chairs',
    title: 'DXRacer Gaming Chairs — Order Now at Master Productions',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/DXRACERGAMIGNCHAIRweb-1600x567.jpg',
    bgClass: 'bg-white',
    targetCategory: 'Gaming Chairs & Tables' as const,
  },
];

export const OPTION2_COLLECTION_BANNERS = [
  {
    id: 'master-your-game',
    title: 'MASTER YOUR GAME — Mastermind Gaming Chairs',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1005/MM%20chair%20Banner%20new%2011-1786x646.jpg',
    targetSectionId: 'section-chairs-tables',
  },
  {
    id: 'dxracer-collection',
    title: 'DXRacer Gaming Chair Collection',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/DXRACERGAMIGNCHAIRweb-1600x567.jpg',
    targetSectionId: 'section-chairs-tables',
  },
  {
    id: 'samsung-collection',
    title: 'Samsung Monitors Collection',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/123/SAMSUNG%20BANNER%201-1600x567.jpg',
    targetSectionId: 'section-new-arrivals',
  },
  {
    id: 'monitor-collection',
    title: 'New Arrival Gaming Monitors',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/114/NEWARRIVALMONITOR20241WEB11-1600x567.jpg',
    targetSectionId: 'section-new-arrivals',
  },
];

export const OPTION2_LATEST_PRODUCTS: Product[] = [
  {
    id: 'mp-5009',
    name: 'Lian-Li LANCOOL 217 INF Mid-Tower PC Case, 2x Pre-Installed Fans, E-ATX/EEB Support, 380mm GPU Clearance, 360mm Radiator Top, Dual PSU Mount, Black | LAN217INFX',
    shortName: 'LANCOOL 217 INF',
    price: 'BHD 49.900',
    numericPrice: 49.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/2178inf-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/2178inf-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/2178inf-800x763.jpg',
    ],
    section: 'Latest',
    brand: 'Lian-Li',
    sku: 'LAN217INFX',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=5009',
    description:
      'Lian-Li LANCOOL 217 INF Mid-Tower PC Case with 2x Pre-Installed Fans, E-ATX/EEB Support, 380mm GPU Clearance, 360mm Radiator Top, Dual PSU Mount, Black | LAN217INFX.',
    summaryBullets: [
      'Mid-Tower PC Case with 2x Pre-Installed Fans',
      'E-ATX / EEB Motherboard Support',
      '380mm GPU Clearance and 360mm Radiator Top Support',
      'Dual PSU Mount in Black finish (LAN217INFX)',
    ],
    specs: [
      { label: 'Brand', value: 'Lian-Li' },
      { label: 'Model / SKU', value: 'LAN217INFX' },
      { label: 'Categories', value: 'Case · Computer Parts' },
      { label: 'Availability', value: 'Out Of Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-4894',
    name: 'Lian Li UNI Fan SL-Infinity Wireless 120 White (3-pack + controller) G99.12SLIN1W3W.00',
    shortName: 'UNI Fan SL-Inf White',
    price: 'BHD 39.900',
    numericPrice: 39.9,
    badge: 'New',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/sl%20wh-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/sl%20wh-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/sl%20wh-800x763.jpg',
    ],
    section: 'Latest',
    brand: 'Lian-Li',
    sku: 'G99.12SLIN1W3W.00',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4894',
    description:
      'The LIAN LI SL UNI FAN SL120 Infinity RGB Triple Pack brings stunning aesthetics and powerful airflow to your build. This kit includes three 120mm ARGB fans with unique infinity mirror lighting and a controller for effortless integration.',
    summaryBullets: [
      'Three 120mm ARGB wireless fans with infinity mirror lighting (White)',
      'Includes wireless controller for streamlined cable-free integration',
      'Special Offer – Limited Stock!',
    ],
    specs: [
      { label: 'Brand', value: 'Lian-Li' },
      { label: 'Model / SKU', value: 'G99.12SLIN1W3W.00' },
      { label: 'Categories', value: 'Fan · Computer Parts' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-4893',
    name: 'Lian Li UNI Fan SL-Infinity Wireless 120 Black (3-pack + controller) G99.12SLIN1W3B.00',
    shortName: 'UNI Fan SL-Inf Black',
    price: 'BHD 39.900',
    numericPrice: 39.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/bk%20triple%20pack-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/bk%20triple%20pack-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/bk%20triple%20pack-800x763.jpg',
    ],
    section: 'Latest',
    brand: 'Lian-Li',
    sku: 'G99.12SLIN1W3B.00',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4893',
    description:
      'The LIAN LI SL UNI FAN SL120 Infinity RGB Triple Pack brings stunning aesthetics and powerful airflow to your build. This kit includes three 120mm ARGB fans with unique infinity mirror lighting and a controller for effortless integration.',
    summaryBullets: [
      'Three 120mm ARGB wireless fans with infinity mirror lighting (Black)',
      'Includes controller for effortless integration',
      'Special Offer – Limited Stock!',
    ],
    specs: [
      { label: 'Brand', value: 'Lian-Li' },
      { label: 'Model / SKU', value: 'G99.12SLIN1W3B.00' },
      { label: 'Categories', value: 'Fan · Computer Parts' },
      { label: 'Availability', value: 'Out Of Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-4890',
    name: 'Divoom MiniToo Retro PC-Style Computer Speaker, Smart Pixel Screen with DIY Faces, Bluetooth & USB Audio, Alarm/White Noise Clock, Desk Setup Gift for Bedroom, Office & Gaming',
    shortName: 'Divoom MiniToo',
    price: 'BHD 37.900',
    numericPrice: 37.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/MINUTOO-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/MINUTOO-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/MINUTOO-800x763.jpg',
    ],
    section: 'Latest',
    brand: 'Divoom',
    sku: 'MP-4890',
    websiteCategory: 'Accessories',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4890',
    description:
      'Divoom MiniToo Retro PC-Style Computer Speaker featuring a Smart Pixel Screen with DIY Faces, Bluetooth & USB Audio, and Alarm/White Noise Clock for Bedroom, Office & Gaming desk setups.',
    summaryBullets: [
      'Retro PC-Style Computer Speaker with Smart Pixel Screen and DIY Faces',
      'Dual Bluetooth & USB Audio connectivity',
      'Built-in Alarm and White Noise Clock',
      'Special Offer – Limited Stock!',
    ],
    specs: [
      { label: 'Brand', value: 'Divoom' },
      { label: 'Categories', value: 'Headset & Speaker · Accessories' },
      { label: 'Connectivity', value: 'Bluetooth & USB Audio' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
];

export const OPTION2_KEYBOARD_PRODUCTS: Product[] = [
  {
    id: 'mp-4801',
    name: 'ATTACK SHARK X68HE Rapid Trigger Magnetic Switch Mechanical Gaming Keyboard, USB-C Wired Connection, 60% TKL RGB Backlit, PBT Keycaps, 0.01mm RT Accuracy, 8000Hz Polling Rate, with Adjustable Actuation for Win/Mac. Black',
    shortName: 'Attack Shark X68HE',
    price: 'BHD 19.900',
    numericPrice: 19.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/228/ATTACK%20SHARK%20X68HE%20BLACK-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/228/ATTACK%20SHARK%20X68HE%20BLACK-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/228/ATTACK%20SHARK%20X68HE%20BLACK-800x763.jpg',
    ],
    section: 'Keyboards',
    brand: 'Attack Shark',
    sku: 'X68HE-BLACK',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Keyboard?product_id=4801',
    description:
      'ATTACK SHARK X68HE Rapid Trigger Magnetic Switch Mechanical Gaming Keyboard with USB-C Wired Connection, 60% TKL RGB Backlit layout, PBT Keycaps, 0.01mm RT Accuracy, 8000Hz Polling Rate, and Adjustable Actuation for Win/Mac in Black.',
    summaryBullets: [
      'Rapid Trigger Magnetic Switch with 0.01mm RT Accuracy & Adjustable Actuation',
      '8000Hz Polling Rate over USB-C Wired Connection',
      '60% TKL RGB Backlit design with durable PBT Keycaps for Win/Mac',
      'Special Offer – Limited Stock!',
    ],
    specs: [
      { label: 'Brand', value: 'Attack Shark' },
      { label: 'Model / SKU', value: 'X68HE Black' },
      { label: 'Categories', value: 'Keyboard · Accessories' },
      { label: 'Polling Rate', value: '8000Hz · 0.01mm RT Accuracy' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-5247',
    name: 'Redragon FIZZ Magnetic Plus 60% RGB Gaming Keyboard – Black |K617RGB-MP',
    shortName: 'Redragon FIZZ K617',
    price: 'BHD 17.500',
    numericPrice: 17.5,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/k617MP-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/k617MP-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/k617MP-800x763.jpg',
    ],
    section: 'Keyboards',
    brand: 'Redragon',
    sku: 'K617RGB-MP',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Keyboard?product_id=5247',
    description:
      'Redragon FIZZ Magnetic Plus 60% RGB Gaming Keyboard – Black (K617RGB-MP) featuring wired connectivity, linear magnetic switches, and compact 60% RGB backlit gaming ergonomics.',
    summaryBullets: [
      'Magnetic switch keyboard with linear switch tactile response',
      'Compact 60% RGB gaming layout in Black',
      'Reliable wired connectivity',
    ],
    specs: [
      { label: 'Brand', value: 'Redragon' },
      { label: 'Model / SKU', value: 'K617RGB-MP' },
      { label: 'Connectivity', value: 'WIRED' },
      { label: 'Switch Type', value: 'Magnetic switch (Linear)' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
];

export const OPTION2_CHAIRS_TABLES_PRODUCTS: Product[] = [
  {
    id: 'mp-1047',
    name: 'DXRacer Formula gaming Chair - Black / Red - GC-F101-NR-D3',
    shortName: 'DXRacer Formula',
    price: 'BHD 94.900',
    numericPrice: 94.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1006/DXRacer%20Formula%20CHAIR%20RED-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1006/DXRacer%20Formula%20CHAIR%20RED-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1006/DXRacer%20Formula%20CHAIR%20RED-800x763.jpg',
    ],
    section: 'Gaming Chairs & Tables',
    brand: 'DXRacer',
    sku: 'GC-F101-NR-D3',
    websiteCategory: 'Accessories',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=1047',
    description:
      'The computer game chair of the Formula OH / FD101 / NB series from DXRacer is designed to meet the needs of a user who spends a lot of time every day working on a PC or laptop. Maximum comfort is provided by the ergonomics of the seat, as well as the ability to adjust the height and angle of the backrest.',
    summaryBullets: [
      'Ergonomic DXRacer Formula series seat design in Black / Red',
      'Adjustable seat height and backrest recline angle',
      'Built for extended daily PC gaming and work sessions',
    ],
    specs: [
      { label: 'Brand', value: 'DXRacer' },
      { label: 'Model / SKU', value: 'GC-F101-NR-D3' },
      { label: 'Categories', value: 'Gaming Chairs & Tables' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-1683',
    name: 'Mastermind Gaming Chair – M3 – Red/black',
    shortName: 'Mastermind M3 Chair',
    price: 'BHD 59.900',
    originalPrice: 'BHD 78.900',
    discountBadge: 'SALE',
    numericPrice: 59.9,
    badge: 'Sale',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M3%20RED%200012-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M3%20RED%200012-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M3%20RED%200012-800x763.jpg',
    ],
    section: 'Gaming Chairs & Tables',
    brand: 'Mastermind',
    sku: 'MM-M3-REDBLACK',
    websiteCategory: 'Ready PC & Offers',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=1683',
    description:
      'Mastermind Gaming Chair – M3 – Red/black ergonomic gaming chair featuring supportive side bolsters, adjustable height & tilt, and signature Mastermind Red/Black racing styling.',
    summaryBullets: [
      'Signature Mastermind M3 ergonomic racing profile in Red/Black',
      'Special Sale Offer — BHD 59.900 (was BHD 78.900)',
      'Backed by One year Warranty From Masterproductions.',
    ],
    specs: [
      { label: 'Brand', value: 'Mastermind' },
      { label: 'Model / SKU', value: 'M3 – Red/black' },
      { label: 'Categories', value: 'Gaming Chairs & Tables' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-1690',
    name: 'Mastermind Gaming Chair – M2 RGB – White',
    shortName: 'Mastermind M2 RGB',
    price: 'BHD 69.900',
    originalPrice: 'BHD 83.900',
    discountBadge: 'SALE',
    numericPrice: 69.9,
    badge: 'Sale',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M2%20RGB%20W-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M2%20RGB%20W-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/10001/M2%20RGB%20W-800x763.jpg',
    ],
    section: 'Gaming Chairs & Tables',
    brand: 'Mastermind',
    sku: 'MM-M2-RGB-WHITE',
    websiteCategory: 'Ready PC & Offers',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=1690',
    description:
      'Mastermind Gaming Chair – M2 RGB – White featuring integrated RGB perimeter lighting, supportive head and lumbar cushions, and crisp white gaming aesthetics.',
    summaryBullets: [
      'Integrated RGB edge lighting in sleek White finish',
      'Special Sale Offer — BHD 69.900 (was BHD 83.900)',
      'Backed by One year Warranty From Masterproductions.',
    ],
    specs: [
      { label: 'Brand', value: 'Mastermind' },
      { label: 'Model / SKU', value: 'M2 RGB – White' },
      { label: 'Categories', value: 'Gaming Chairs & Tables' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-5204',
    name: 'ACEGEEK EVO Fabric Gaming Chair – Black',
    shortName: 'ACEGEEK EVO Chair',
    price: 'BHD 79.900',
    numericPrice: 79.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/evo-fab-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/evo-fab-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/evo-fab-800x763.jpg',
    ],
    section: 'Gaming Chairs & Tables',
    brand: 'Acegeek',
    sku: 'ACEGEEK-EVO-FAB',
    websiteCategory: 'Accessories',
    productUrl:
      'https://www.masterproductionsbh.com/Gaming_Chairs_Tables?product_id=5204',
    description:
      'ACEGEEK EVO Fabric Gaming Chair – Black upholstered in breathable woven fabric for cool, supportive comfort during long gaming and desk sessions.',
    summaryBullets: [
      'Breathable woven black fabric upholstery',
      'Ergonomic high-back gaming support',
      'In stock at Master Productions Bahrain',
    ],
    specs: [
      { label: 'Brand', value: 'Acegeek' },
      { label: 'Model / SKU', value: 'EVO Fabric – Black' },
      { label: 'Categories', value: 'Gaming Chairs & Tables' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
];

export const OPTION2_MOUSE_PRODUCTS: Product[] = [
  {
    id: 'mp-aoc-gm500',
    name: 'AOC GM500 Gaming Mice, 8 Button, 5000 DPI, RGB – Black | GM500',
    shortName: 'AOC GM500',
    price: 'BHD 4.000',
    originalPrice: 'BHD 10.500',
    discountBadge: 'SALE',
    numericPrice: 4.0,
    badge: 'Sale',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/GM500-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/GM500-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/GM500-800x763.jpg',
    ],
    section: 'Mouse',
    brand: 'AOC',
    sku: 'GM500',
    websiteCategory: 'Ready PC & Offers',
    productUrl:
      'https://www.masterproductionsbh.com/Mouse/aoc-gm500-gaming-mice-8-button-5000-dpi-rgb-black-gm500.html',
    description:
      'AOC GM500 Gaming Mice with 8 Programmable Buttons, 5000 DPI Optical Sensor, and RGB Lighting in Black | GM500.',
    summaryBullets: [
      '8 Programmable Buttons with 5000 DPI Optical Sensor',
      'Customizable RGB Lighting in Black',
      'Special Sale Offer — BHD 4.000 (was BHD 10.500)',
    ],
    specs: [
      { label: 'Brand', value: 'AOC' },
      { label: 'Model / SKU', value: 'GM500' },
      { label: 'Categories', value: 'Mouse · Black Friday Sale' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
  {
    id: 'mp-4911',
    name: 'Alienware Wired/Wireless Gaming Mouse AW610M - 16000 DPI Optical Sensor, 350 Hour Rechargeable Battery, 7 Buttons, 3-ZONE 16.8m AlienFX RGB Lighting, Ergonomic - Dark Side of the Moon',
    shortName: 'Alienware AW610M',
    price: 'BHD 23.500',
    numericPrice: 23.5,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/71aMgnC5cWL._AC_SL1500_-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/71aMgnC5cWL._AC_SL1500_-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/717FE0H+kNL._AC_SL1500_-800x763.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/71aMgnC5cWL._AC_SL1500_-800x763.jpg',
    ],
    section: 'Mouse',
    brand: 'Alienware',
    sku: 'AW610M',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Mouse?product_id=4911',
    description:
      'Alienware Wired/Wireless Gaming Mouse AW610M featuring a custom 16000 DPI Optical Sensor, up to 350 Hour Rechargeable Battery, 7 Buttons, and 3-Zone 16.8m AlienFX RGB Lighting in Dark Side of the Moon.',
    summaryBullets: [
      'Wired / Wireless dual mode with up to 350-hour battery life',
      '16,000 DPI custom optical sensor and 7 programmable buttons',
      '3-Zone 16.8M AlienFX RGB lighting (Dark Side of the Moon)',
    ],
    specs: [
      { label: 'Brand', value: 'Alienware' },
      { label: 'Model / SKU', value: 'AW610M' },
      { label: 'Categories', value: 'Mouse · Accessories' },
      { label: 'Availability', value: 'In Stock' },
      { label: 'Warranty', value: 'One year Warranty From Masterproductions.' },
    ],
  },
];

export const OPTION2_EXTRA_CATALOG_PRODUCTS: Product[] = [
  {
    id: 'mp-4892',
    name: 'LIAN LI UNI FAN SL INFINITY WIRELESS 120 White Single pack',
    shortName: 'UNI Fan Single White',
    price: 'BHD 12.500',
    numericPrice: 12.5,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/1pack%20wh-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/1pack%20wh-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/1pack%20wh-800x763.jpg',
    ],
    section: 'Latest',
    brand: 'Lian-Li',
    sku: '12SLIN1W1W',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4892',
    description:
      'LIAN LI UNI FAN SL INFINITY WIRELESS 120 White Single pack expansion fan with infinity mirror ARGB lighting.',
  },
  {
    id: 'mp-4859',
    name: 'Fractal North XL E-ATX Mid Tower Computer Case, Mesh Side Panel, 3x Aspect 140mm PWM Included, Up to 420mm Radiator 9x Fans Support, Dust Filters, Type-C, 2x USB 3.0, White | FD-C-NOR1X-03',
    shortName: 'Fractal North XL',
    price: 'BHD 89.900',
    numericPrice: 89.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/wh-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/wh-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/wh-800x763.jpg',
    ],
    section: 'Computer Parts',
    brand: 'Fractal',
    sku: 'FD-C-NOR1X-03',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4859',
    description:
      'North XL combines a transformative take on the gaming PC case with a generous form factor. It fuses design materials with airflow engineering, including 3x Aspect 140mm PWM fans and up to 420mm radiator support.',
  },
  {
    id: 'mp-2928',
    name: 'Asus Hyperion GR701 Full Tower E-ATX Gaming Case, 9 Expansion Slots, Tempered Glass, Up To 420mm Radiator Support, 3x 140 mm Fans (Front), ARGB Aura Sync, Black | 90DC00F0-B39000',
    shortName: 'ASUS Hyperion GR701',
    price: 'BHD 149.900',
    numericPrice: 149.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100001/GR701-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100001/GR701-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100001/GR701-800x763.jpg',
    ],
    section: 'Computer Parts',
    brand: 'ASUS',
    sku: '90DC00F0-B39000',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=2928',
    description:
      'Asus Hyperion GR701 Full Tower E-ATX Gaming Case with 9 Expansion Slots, Tempered Glass, Up To 420mm Radiator Support, 3x 140mm Front Fans, and ARGB Aura Sync in Black.',
  },
  {
    id: 'mp-4995',
    name: 'DeepCool CG530U 4F Panoramic Curved Glass Dual Chamber ATX PC Case ( White)',
    shortName: 'DeepCool CG530U',
    price: 'BHD 42.900',
    numericPrice: 42.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/CG530U%20WH-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/CG530U%20WH-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/CG530U%20WH-800x763.jpg',
    ],
    section: 'Computer Parts',
    brand: 'DeepCool',
    sku: 'CG530U-4F-WH',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4995',
    description:
      'DeepCool CG530U 4F Panoramic Curved Glass Dual Chamber ATX PC Case (White), 475×285×380mm, ABS+SPCC+Tempered glass, supporting ITX/Micro-ATX/ATX & Rear Connector motherboards.',
  },
  {
    id: 'mp-5538',
    name: 'ASRock Phantom Gaming X870 Riptide WiFi 7 AMD Ryzen Socket AM5 ATX Motherboard DDR5 DIMMs 8000 MHz 256 GB USB4 M.2 SATA3 6.0 Gb/s',
    shortName: 'ASRock X870 Riptide',
    price: 'BHD 89.900',
    numericPrice: 89.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/x870rip-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/x870rip-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/x870rip-800x763.jpg',
    ],
    section: 'Computer Parts',
    brand: 'ASRock',
    sku: 'X870-RIPTIDE-WIFI',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/Computer_Components/Motherboards?product_id=5538',
    description:
      'ASRock Phantom Gaming X870 Riptide WiFi 7 AMD Ryzen Socket AM5 ATX Motherboard supporting DDR5 8000 MHz up to 256 GB, USB4, M.2, and SATA3 6.0 Gb/s.',
  },
  {
    id: 'mp-5523',
    name: 'ASRock Challenger Radeon RX 9070 XT 16GB GDDR6 PCI Express 5.0 x16 Graphics Card RX9070XT CL 16G',
    shortName: 'RX 9070 XT 16GB',
    price: 'BHD 459.900',
    numericPrice: 459.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/chall9070xt-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/chall9070xt-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/chall9070xt-800x763.jpg',
    ],
    section: 'Computer Parts',
    brand: 'ASRock',
    sku: 'RX9070XT CL 16G',
    websiteCategory: 'Computer Parts',
    productUrl:
      'https://www.masterproductionsbh.com/Computer_Components/Graphic_Card?product_id=5523',
    description:
      'ASRock Challenger Radeon RX 9070 XT 16GB GDDR6 PCI Express 5.0 x16 Graphics Card (RX9070XT CL 16G).',
  },
  {
    id: 'mp-4682',
    name: 'Attack Shark K75 RGB Transparent Mechanical Gaming Keyboard – Black',
    shortName: 'Attack Shark K75',
    price: 'BHD 21.900',
    numericPrice: 21.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/227/Attack%20Shark%20K75%20RGB-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/227/Attack%20Shark%20K75%20RGB-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/227/Attack%20Shark%20K75%20RGB-800x763.jpg',
    ],
    section: 'Keyboards',
    brand: 'Attack Shark',
    sku: 'K75-RGB-BLACK',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Keyboard?product_id=4682',
    description:
      'Attack Shark K75 RGB Transparent Mechanical Gaming Keyboard in Black with vivid translucent keycaps and RGB backlighting.',
  },
  {
    id: 'mp-4464',
    name: 'ATTACK SHARK X11 Lightweight Wireless Gaming Mouse with RGB Charging Dock,Tri-Mode-2.4G/USB-C Wired/BT,22K DPI,PAW3311 Optical Sensor,HUYU Switch, 5 programmable Buttons for PC/Mac(RED)',
    shortName: 'Attack Shark X11 Red',
    price: 'BHD 13.900',
    numericPrice: 13.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20r-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20r-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20r-800x763.jpg',
    ],
    section: 'Mouse',
    brand: 'Attack Shark',
    sku: 'X11-RED',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Mouse?product_id=4464',
    description:
      'ATTACK SHARK X11 Lightweight Wireless Gaming Mouse with RGB Charging Dock, Tri-Mode 2.4G/USB-C Wired/BT, 22K DPI PAW3311 Optical Sensor, HUYU Switch, 5 programmable buttons in Red.',
  },
  {
    id: 'mp-4465',
    name: 'ATTACK SHARK X11 Lightweight Wireless Gaming Mouse with RGB Charging Dock,Tri-Mode-2.4G/USB-C Wired/BT,22K DPI,PAW3311 Optical Sensor,HUYU Switch, 5 programmable Buttons for PC/Mac(WHITE)',
    shortName: 'Attack Shark X11 White',
    price: 'BHD 13.900',
    numericPrice: 13.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20w-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20w-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/223/x11%20w-800x763.jpg',
    ],
    section: 'Mouse',
    brand: 'Attack Shark',
    sku: 'X11-WHITE',
    websiteCategory: 'Accessories',
    productUrl: 'https://www.masterproductionsbh.com/Mouse?product_id=4465',
    description:
      'ATTACK SHARK X11 Lightweight Wireless Gaming Mouse with RGB Charging Dock, Tri-Mode 2.4G/USB-C Wired/BT, 22K DPI PAW3311 Optical Sensor, HUYU Switch, 5 programmable buttons in White.',
  },
  {
    id: 'mp-3528',
    name: 'Samsung 24-inch Essential Curved Monitor - 60Hz - VA panel - LC24F390FHMXUE',
    shortName: 'Samsung 24" Curved',
    price: 'BHD 53.500',
    originalPrice: 'BHD 64.900',
    discountBadge: 'SALE',
    numericPrice: 53.5,
    badge: 'Sale',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/Essential%20Curved%20Monitor%201A-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/Essential%20Curved%20Monitor%201A-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/Essential%20Curved%20Monitor%201A1-800x763.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/100002/101/Essential%20Curved%20Monitor%201A-800x763.jpg',
    ],
    section: 'Monitor',
    brand: 'Samsung',
    sku: 'LC24F390FHMXUE',
    websiteCategory: 'Monitor',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=3528',
    description:
      '1,800R screen curvature allows your eyes to track smoothly across the entire display while maintaining a constant viewing distance. Includes Eye Saver Mode and Samsung Flicker Free technology for comfortable extended viewing.',
    summaryBullets: [
      '1,800R Curved 24-inch VA panel display (60Hz)',
      'Eye Saver Mode reduces blue light emissions and eye fatigue',
      'Samsung Flicker Free technology for comfortable work and gaming',
      'Special Sale Offer — BHD 53.500 (was BHD 64.900)',
    ],
  },
  {
    id: 'mp-4962',
    name: 'SAMSUNG 27” Odyssey OLED G6 G60SF QHD QD-OLED Gaming Monitor, 500Hz Refresh Rate, 0.03ms (GtG) Response Time, G-Sync Compatible, VESA DisplayHDR TrueBlack 500, LS27FG602SNXZA, 2025',
    shortName: 'Odyssey OLED G6',
    price: 'BHD 399.900',
    numericPrice: 399.9,
    badge: 'New',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/g6%20500-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/g6%20500-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/g6%20500-800x763.jpg',
    ],
    section: 'Monitor',
    brand: 'Samsung',
    sku: 'LS27FG602SNXZA',
    websiteCategory: 'Monitor',
    productUrl:
      'https://www.masterproductionsbh.com/index.php?route=product/product&product_id=4962',
    description:
      'SAMSUNG 27” Odyssey OLED G6 G60SF QHD QD-OLED Gaming Monitor featuring an ultra-fast 500Hz Refresh Rate, 0.03ms (GtG) Response Time, G-Sync Compatibility, and VESA DisplayHDR TrueBlack 500.',
  },
  {
    id: 'mp-4032',
    name: 'AOC 24G11E Gaming Monitor, 24" FHD IPS Display, 180Hz Refresh Rate, 0.5ms (MPRT) Response Time, 16.7m Display Colors, AdaptiveSync Technology, 3-Sided Frameless, Black | 24G11E',
    shortName: 'AOC 24G11E 180Hz',
    price: 'BHD 54.900',
    numericPrice: 54.9,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/115/AOC%2024G11E-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/115/AOC%2024G11E-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/115/AOC%2024G11E-800x763.jpg',
    ],
    section: 'Monitor',
    brand: 'AOC',
    sku: '24G11E',
    websiteCategory: 'Monitor',
    productUrl: 'https://www.masterproductionsbh.com/Moniter?product_id=4032',
    description:
      'AOC 24G11E Gaming Monitor featuring a 24" FHD IPS Display, 180Hz Refresh Rate, 0.5ms (MPRT) Response Time, 16.7M Display Colors, AdaptiveSync Technology, and 3-Sided Frameless design.',
  },
  {
    id: 'mp-825',
    name: 'HP 290 MT G3 Core i3-9100 4GB DDR4 1TB HDD Intel UHD Graphics 630 DOS – 8VR56EA + HP V194 18.5-in Monitor',
    shortName: 'HP 290 MT G3',
    price: 'BHD 155.000',
    numericPrice: 155.0,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1002/hp%20pc%20290%20g3%20mt-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1002/hp%20pc%20290%20g3%20mt-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1002/hp%20pc%20290%20g3%20mt-800x763.jpg',
    ],
    section: 'Ready PC & Offers',
    brand: 'HP',
    sku: '8VR56EA',
    websiteCategory: 'Ready PC & Offers',
    productUrl: 'https://www.masterproductionsbh.com/desktop-builds?product_id=825',
    description:
      'Take on your everyday work at an affordable price with the HP 290 MT bundled with HP V194 18.5-in Monitor, 9th Gen Intel Core i3-9100 processor, 4GB DDR4 RAM, and 1TB HDD.',
  },
  {
    id: 'mp-4990',
    name: 'READY TO PLAY SYSTEM - AMD Ryzen 7 9800X3D,RTX 5080 16GB,,32GB DDR5 RAM,1TB NVMe SSD,Gigabyte X870 WiFi 7,NZXT Kraken 240 RGB,850W PSU,NZXT H5 Flow RGB Case,Windows 11 Pro - RTP # 4573',
    shortName: 'RTP #4573 RTX 5080',
    price: 'BHD 1,259.000',
    numericPrice: 1259.0,
    badge: 'Out of Stock',
    inStock: false,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/4573-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/4573-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/4573-800x763.jpg',
    ],
    section: 'Ready PC & Offers',
    brand: 'NZXT',
    sku: 'RTP # 4573',
    websiteCategory: 'Ready PC & Offers',
    productUrl: 'https://www.masterproductionsbh.com/desktop-builds?product_id=4990',
    description:
      'READY TO PLAY SYSTEM featuring AMD Ryzen 7 9800X3D, RTX 5080 16GB, 32GB DDR5 RAM, 1TB NVMe SSD, Gigabyte X870 WiFi 7, NZXT Kraken 240 RGB, 850W PSU, NZXT H5 Flow RGB Case, and Windows 11 Pro.',
  },
  {
    id: 'mp-1205',
    name: 'WIFI Smart 1080P 2.0MP Tuya Super Mini CCTV Camera - PST-WJ01',
    shortName: 'Tuya Mini CCTV',
    price: 'BHD 13.500',
    numericPrice: 13.5,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1000/Smart%20WIFI%20Super%20Mini%20CCTV-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1000/Smart%20WIFI%20Super%20Mini%20CCTV-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1000/Smart%20WIFI%20Super%20Mini%20CCTV-800x763.jpg',
    ],
    section: 'Smart Appliances',
    brand: 'Tuya',
    sku: 'PST-WJ01',
    websiteCategory: 'Smart Appliances',
    productUrl:
      'https://www.masterproductionsbh.com/smart-appliances?product_id=1205',
    description:
      'WIFI Smart 1080P 2.0MP Tuya Super Mini CCTV Camera (PST-WJ01) for indoor smart home monitoring.',
  },
  {
    id: 'mp-679',
    name: 'Cafe Desire Coin Karak and Coffee Vending Machine - 3 Flavor',
    shortName: 'Cafe Desire Coin 3F',
    price: 'BHD 262.000',
    numericPrice: 262.0,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1007/coin%20machine-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1007/coin%20machine-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1007/coin%20machine-800x763.jpg',
    ],
    section: 'Vending Machine',
    brand: 'Cafe Desire',
    sku: 'CD-COIN-3F',
    websiteCategory: 'Vending Machine',
    productUrl:
      'https://www.masterproductionsbh.com/vending-machine?product_id=679',
    description:
      'Cafe Desire Coin Karak and Coffee Vending Machine with 3 Containers (dispenses 3 different flavors at the same time) and 15-second dispense speed for 6.5 oz cups.',
    summaryBullets: [
      '3 separate containers — dispenses 3 different flavors',
      '15 seconds dispense speed (6.5 Ounce cup)',
      'Coin-operated commercial Karak & Coffee vending system',
    ],
  },
  {
    id: 'mp-1128',
    name: 'Cafe Desire Double Flavor Karak and Coffee Vending Machine - 2 Flavor',
    shortName: 'Cafe Desire 2 Flavor',
    price: 'BHD 149.900',
    numericPrice: 149.9,
    badge: 'In Stock',
    inStock: true,
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1013/Double%20Flavor%20machine-525x525.jpg',
    galleryImages: [
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1013/Double%20Flavor%20machine-525x525.jpg',
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1013/Double%20Flavor%20machine-800x763.jpg',
    ],
    section: 'Vending Machine',
    brand: 'Cafe Desire',
    sku: 'CD-DOUBLE-2F',
    websiteCategory: 'Vending Machine',
    productUrl:
      'https://www.masterproductionsbh.com/vending-machine?product_id=1128',
    description:
      'Cafe Desire Double Flavor Karak and Coffee Vending Machine – 2 Flavor commercial beverage dispenser.',
  },
];

export const OPTION2_LISTING_PRODUCTS: Product[] = [
  ...OPTION2_LATEST_PRODUCTS,
  ...OPTION2_KEYBOARD_PRODUCTS,
  ...OPTION2_CHAIRS_TABLES_PRODUCTS,
  ...OPTION2_MOUSE_PRODUCTS,
  ...OPTION2_EXTRA_CATALOG_PRODUCTS,
];

const byIds = (ids: readonly string[]): Product[] =>
  ids
    .map((id) => OPTION2_LISTING_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

export const OPTION2_NEW_ITEMS_PRODUCTS: Product[] = byIds([
  'mp-4892',
  'mp-4995',
  'mp-4682',
  'mp-4962',
  'mp-4894',
  'mp-4890',
]);

export const OPTION2_BEST_SELLER_PRODUCTS: Product[] = byIds([
  'mp-4859',
  'mp-5523',
  'mp-3528',
  'mp-5538',
  'mp-4464',
  'mp-825',
]);

export const OPTION2_NEW_ARRIVALS_CAROUSEL_PRODUCTS: Product[] = byIds([
  'mp-4465',
  'mp-4032',
  'mp-4990',
  'mp-1205',
  'mp-679',
  'mp-1128',
]);

export const OPTION2_PDP_FEATURED_PRODUCT: Product = OPTION2_LATEST_PRODUCTS[0];

export const OPTION2_CATEGORIES: CategoryItem[] = [
  {
    id: 'opt2-cat-ready-pc',
    name: 'Ready PC & Offers',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/4573-525x525.jpg',
    listingCategory: 'Ready PC & Offers',
  },
  {
    id: 'opt2-cat-computer-cases',
    name: 'Computer Cases',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1%20coupons/229/wh-525x525.jpg',
    listingCategory: 'Computer Parts',
  },
  {
    id: 'opt2-cat-chairs',
    name: 'Gaming Chairs',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1006/DXRacer%20Formula%20CHAIR%20RED-525x525.jpg',
    listingCategory: 'Gaming Chairs & Tables',
  },
  {
    id: 'opt2-cat-monitors',
    name: 'Monitor',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/zak/g6%20500-525x525.jpg',
    listingCategory: 'Monitor',
  },
];

export const OPTION2_BRANDS: BrandItem[] = [
  {
    id: 'intel',
    name: 'Intel',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/640px-Intel-logo.svg-200x200.png',
  },
  {
    id: 'asus',
    name: 'ASUS',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/asus_logo.ai_-200x200.png',
  },
  {
    id: 'nzxt',
    name: 'NZXT',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/NZXT-200x200.jpg',
  },
  {
    id: 'alienware',
    name: 'Alienware',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1008/Alienware-200x200.jpg',
  },
  {
    id: 'aoc',
    name: 'AOC',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/AOC-200x200.jpg',
  },
  {
    id: 'deepcool',
    name: 'DeepCool',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/deepcool-200x200.jpg',
  },
  {
    id: 'zotac',
    name: 'ZOTAC Gaming',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/ZOTAC-200x200.jpg',
  },
  {
    id: 'mastermind',
    name: 'Mastermind',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/MM-200x200.jpg',
  },
  {
    id: 'lian-li',
    name: 'Lian-Li',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1009/lianli-200x200.jpg',
  },
  {
    id: 'razer',
    name: 'Razer',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/RAZER-200x200.jpg',
  },
  {
    id: 'redragon',
    name: 'Redragon',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/Redragon-200x200.jpg',
  },
  {
    id: 'msi',
    name: 'MSI',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/msi-200x200.jpg',
  },
  {
    id: 'amd',
    name: 'AMD',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1008/AMD-200x200.jpg',
  },
  {
    id: 'glorious',
    name: 'Glorious',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/Glorious-200x200.jpg',
  },
  {
    id: 'gigabyte',
    name: 'GIGABYTE',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/ogimg-logo-200x200.png',
  },
  {
    id: 'amazon-echo',
    name: 'Amazon Echo',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1008/amazon%20echo-200x200.jpg',
  },
  {
    id: 'logitech',
    name: 'Logitech',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1010/logitech-200x200.jpg',
  },
  {
    id: 'corsair',
    name: 'Corsair',
    image:
      'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/brands/corsair-200x200.jpg',
  },
];

// ============================================================================
// SHARED / OPTION 3 & OPTION 4 DATA (PRESERVED FOR OTHER VARIANTS)
// ============================================================================

export const HERO_SLIDES: PromoBannerSlide[] = [
  {
    id: 'zotac-rtx-50',
    kicker: 'ZOTAC GAMING GEFORCE',
    title: 'Unleash the Beast!',
    subtitle: 'RTX 50 Series 5060 - 5060Ti - 5070 - 5070Ti - 5080',
    image: '/images/banner-main.png',
  },
  {
    id: 'mastermind-chairs-hero',
    kicker: 'MASTERMIND',
    title: 'Gaming Chairs',
    subtitle: 'Premium Quality',
    image: '/images/banner-chairs.png',
  },
];

export const NEW_ARRIVALS_PRODUCTS: Product[] = OPTION2_LATEST_PRODUCTS;

export const CATEGORIES: CategoryItem[] = OPTION2_CATEGORIES;

export const KEYBOARD_PRODUCTS: Product[] = OPTION2_KEYBOARD_PRODUCTS;

export const CHAIRS_BANNER: PromoBannerSlide = {
  id: 'gaming-chairs-promo',
  kicker: 'MASTERMIND',
  title: 'Gaming Chairs',
  subtitle: 'Premium Quality',
  image:
    'https://s3.eu-central-2.wasabisys.com/masterproductionsbh2026/cache/catalog/1005/MM%20chair%20Banner%20new%2011-1786x646.jpg',
};

export const CHAIRS_TABLES_PRODUCTS: Product[] = OPTION2_CHAIRS_TABLES_PRODUCTS;

export const MOUSE_PRODUCTS: Product[] = OPTION2_MOUSE_PRODUCTS;

export const BRANDS: BrandItem[] = [
  { id: 'steelseries', name: 'SteelSeries' },
  { id: 'intel', name: 'Intel' },
  { id: 'asus', name: 'ASUS' },
];

export const ALL_PRODUCTS: Product[] = OPTION2_LISTING_PRODUCTS;
