/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, BrandPillar } from './types';

export const PRODUCTS: Product[] = [
  // --- CORE COLLECTION ---
  {
    id: 'core-heavyweight-hoodie',
    name: '201 CORE Heavyweight Hoodie',
    tagline: 'Oversized luxury street hoodie crafted in ultra-dense weave.',
    category: 'streetwear',
    collection: 'Core',
    price: 95,
    description: 'Developed from 450GSM loopback organic cotton, this hoodie exhibits meticulous drop-shoulder lines, double-dry ribbed cuffs, and an updated minimalist profile. A clean, heavyweight piece offering the perfect boxed drape.',
    details: [
      '450GSM Heavyweight organic French Cotton',
      'Minimalist stitch-reinforced front structural pockets',
      'No drawstrings for a sleek premium aesthetic',
      'Double-lined structured extra large hood',
      'Pre-shrunken with customized eco-tint treatments'
    ],
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'1" wearing size XL (Oversized Street Fit)',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black / White Stitches', hex: '#0D0D0D' },
      { name: 'Heather Silver', hex: '#C0C0C0' }
    ]
  },
  {
    id: 'core-circular-tee',
    name: '201 CORE Signature Crest Tee',
    tagline: 'Combed ring-spun cotton drape with elevated logo work.',
    category: 'legacy',
    collection: 'Core',
    price: 45,
    description: 'An essential for daily rotation. Made using 260GSM pre-shrunk combed ring-spun cotton. Features our classic primary circular crest layout on the center-chest and the trademark slogan "THIS IS 201." in high-contrast athletic ink across the back.',
    details: [
      '260GSM Premium combed heavyweight apparel',
      'Ribbed collar band with neck-tape protection',
      'High-performance screen print chest seal',
      'Comfort-focused relaxed street fitting',
      'Resistant to color fading or shrinkage'
    ],
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'2" wearing size L (Standard Relaxed Fit)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Washed Black', hex: '#1A1A1A' },
      { name: 'Optical White', hex: '#FFFFFF' }
    ]
  },

  // --- BUILT ON FAMILY COLLECTION ---
  {
    id: 'family-team-jersey',
    name: '201 "FAMILY FIRST" Team Jersey',
    tagline: 'Pro athletic mesh jersey celebrating those who stand beside us.',
    category: 'sports',
    collection: 'Built on Family',
    price: 85,
    description: 'Engaged with standard division-level active polyester mesh, this Jersey delivers authentic field performance. Embellished with standard double-stitch numbers, shoulder cresting, and our core message: "Built on Family, Driven by Legacy."',
    details: [
      'Authentic double-knit athletic-performance mesh',
      'Custom ribbed collars with traditional athletic stripes',
      'Vibrant Carolina Blue underlay shadow-number stitching',
      'Woven vintage tag detailing on bottom hem',
      'Durable flatlock stitching prevent chaffing'
    ],
    image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Athlete is 6\'0" wearing size L (Athletic Cut)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Carolina Blue / Black Accent', hex: '#6BAED6' },
      { name: 'Jet Black / Carolina Accent', hex: '#0D0D0D' }
    ]
  },
  {
    id: 'family-coach-jacket',
    name: '201 FAMILY Field Coach Jacket',
    tagline: 'Weatherproof ripstop shell with bold athletic graphic print.',
    category: 'streetwear',
    collection: 'Built on Family',
    price: 110,
    description: 'Structured to guard from elements while maintaining high-end style. Features premium metallic snaps, adjustable thick drawcords, and custom "FAMILY FIRST" back printing. Highly versatile for city workouts or street commutes.',
    details: [
      'Waterproof nylon ripstop structural outer shell',
      'Comfortable lightweight mesh internal lining',
      'Custom gunmetal branded executive front buttons',
      'Dual active zipper hand-warmer pockets',
      'Adjustable drawstrings at the waist'
    ],
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 5\'11" wearing size L',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pitch Dark', hex: '#050505' },
      { name: 'Silver Storm', hex: '#8E9AA6' }
    ]
  },

  // --- ALL BLACK COLLECTION ---
  {
    id: 'allblack-stealth-hoodie',
    name: '201 ALL BLACK Stealth Hoodie',
    tagline: 'Monochromatic heavy hoodie with velvet-touch embossed branding.',
    category: 'streetwear',
    collection: 'All Black',
    price: 105,
    description: 'A heavy collector item. Set with double-brushed cotton for unparalleled softness and drape. Featuring pitch black embroidered 3D branding, velvet emblem overlay, and overall bold stealth profile.',
    details: [
      '480GSM Triple-weave brushed cotton jersey',
      'Exquisite monochrome black-on-black velvet branding',
      'Thick double-ply structured warm hood',
      'Krypton-dyed carbon black for intense shade longevity',
      'Perfect streetwear contour and aesthetic weight'
    ],
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'3" wearing size XL (Premium Boxy Lounge Fit)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Absolute Charcoal Black', hex: '#020202' }
    ]
  },
  {
    id: 'allblack-stealth-cargo',
    name: '201 ALL BLACK Tapered Cargo',
    tagline: 'High-utility urban trousers with adjustable fit elements.',
    category: 'streetwear',
    collection: 'All Black',
    price: 90,
    description: 'Combining functional athletic mechanics with modern city style. Configured with secure magnetic pockets, heavy-ply custom pocket straps, and lightweight stretch-infused twill for complete field comfort.',
    details: [
      'Stretch-cotton twill weave with double-stitching',
      'Quick-release heavy magnetic buckle pockets',
      'Ribbed active ankle cuffs with side-zipper release',
      'Matte black alloy key ring loop attachment',
      'Reinforced knee panels for maximum field lifespan'
    ],
    image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'1" wearing size 32 (Adjustable Tapered Fit)',
    sizes: ['30', '32', '34', '36'],
    colors: [
      { name: 'Absolute Charcoal Black', hex: '#020202' }
    ]
  },

  // --- CAROLINA COLLECTION ---
  {
    id: 'carolina-athletic-tee',
    name: '201 CAROLINA Collegiate Tee',
    tagline: 'Warm weather sky-blue premium loop-spun athletic tee.',
    category: 'legacy',
    collection: 'Carolina',
    price: 48,
    description: 'Dressed completely in our iconic Carolina blue hue, this premium collegiate-style tee features subtle chest branding and a thick retro athletic neck ribbing. Ideal for training workouts and warm summer nights.',
    details: [
      '240GSM Ring-spun deluxe dyed combed cotton',
      'Original limited vintage-edition Carolina dye formula',
      'Contrast white flatlock accent stitching',
      'Loose classic athletic shoulder construction',
      'Thick vintage tight-fit collar ribbing'
    ],
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'2" wearing size XL (Relaxed Street Fit)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Carolina Blue', hex: '#6BAED6' }
    ]
  },
  {
    id: 'carolina-classic-snapback',
    name: '201 CAROLINA Under-Brim Cap',
    tagline: 'Deep crown structured profile with classic matching shade detail.',
    category: 'accessories',
    collection: 'Carolina',
    price: 40,
    description: 'Designed in standard high-profile form, featuring raised 3D collegiate 201 embroidery and an exclusive custom Carolina Blue under-visor lining. An absolute streetwear standard to complement any streetwear fit.',
    details: [
      'High-crown structured 6-panel canvas architecture',
      'Contrast white and Carolina-yarn micro-stitched crest',
      'Traditional snap closure for custom quick adjustments',
      'Breathable reinforced moisture-wicking internal band',
      'Classic Carolina blue horizontal brim lining'
    ],
    image: 'https://images.unsplash.com/photo-1534215754734-18e55d13ce35?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1534215754734-18e55d13ce35?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Adjustable snapback closure. One Size Fits Most (OS)',
    sizes: ['One Size (OS)'],
    colors: [
      { name: 'Jet Black / Carolina Accent', hex: '#0D0D0D' }
    ]
  },

  // --- CODE PINK COLLECTION ---
  {
    id: 'codepink-heavy-tee',
    name: '201 CODE PINK Heavyweight Tee',
    tagline: 'Garment dyed soft-pink oversized high-fashion tee.',
    category: 'streetwear',
    collection: 'Code Pink',
    price: 45,
    description: 'Formed with a boxier street contour, this heavy combed tee offers comfortable breathability and a distinct soft-pink vintage wash. Features white-embossed athletic 201 numbering on the front center.',
    details: [
      '280GSM Heavy-spun cotton with enzyme-wash treatment',
      'Super-soft vintage rose-tint coloration',
      'White silicone-gel printed athletic custom numbers',
      'Dropped-shoulder boxy fitting for modern streets',
      'Double-stitch seam protection throughout'
    ],
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 5\'9" wearing size M (Boxy Oversized Vintage Fit)',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Vintage Rose Pink', hex: '#FFC0CB' }
    ]
  },
  {
    id: 'codepink-knit-beanie',
    name: '201 CODE PINK Ribbed Beanie',
    tagline: 'Thick dual-layer ribbed roll beanie in highlight tint.',
    category: 'accessories',
    collection: 'Code Pink',
    price: 35,
    description: 'Keep focused on colder training days. Prepared using highly flexible synthetic fibers with standard dual-layer roll cuffs. Features our classic white-and-red athletic tag on the front cuff fold.',
    details: [
      'Double-knit thermal wool-finish acrylic threads',
      'Adjustable fold cuff with signature branding patch',
      'Stretch-fit form fits comfortably around any crown',
      'Breathable weave prevents heat traps',
      'Fade-resistant under cold machine washer settings'
    ],
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Stretch knitted design. One Size Fits Most (OS)',
    sizes: ['One Size (OS)'],
    colors: [
      { name: 'Vintage Rose Pink', hex: '#FFC0CB' }
    ]
  },

  // --- LEGACY COLLECTION ---
  {
    id: 'legacy-championship-varsity',
    name: '201 LEGACY Varsity Jacket',
    tagline: 'Heavyweight Melton wool body paired with elite-grade leather accents.',
    category: 'legacy',
    collection: 'Legacy',
    price: 180,
    description: 'The ultimate pinnacle of the 201 legacy movement. Embellished with standard 3D custom chenille team patches, comfortable premium quilted lining, and full-grain leather sleeves. Built to stay in the family for decades.',
    details: [
      'Premium 24oz heavy-duty Melton Wool torso construction',
      'Hand-crafted full-grain natural leather-look sleeves',
      'Oversized raised wool chenille chest patches',
      'High-density rib-knit collar, sleeve cuffs, and waistband',
      'Snap-button front closer with inner secure phone chest pocket'
    ],
    image: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'2" wearing size L (Authentic Heavy Varsity Cut)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Midnight Wool / Cream Sleeves', hex: '#111111' }
    ]
  },
  {
    id: 'legacy-custom-jersey',
    name: '201 "THIS IS 201." Edition Jersey',
    tagline: 'White & Red dynamic custom stitched heritage jersey.',
    category: 'sports',
    collection: 'Legacy',
    price: 90,
    description: 'Representing true victory and future focus. Highlighted with sharp red borders, double-stitch silver grey numbers, and standard pro-stadium design aesthetics. Celebrates our official city movement origins.',
    details: [
      'High-grade moisture-wicking anti-pill sports mesh',
      'Striking red and silver tackle-twill chest numbers',
      'Ribbed athletic neckband with white and red striping',
      'Athletic fit designed for players and streetwear creators',
      'Subtle 201 brand crown patch heat-pressed on sleeve'
    ],
    image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=650&q=80',
    images: [
      'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=650&q=80',
      'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80'
    ],
    modelInfo: 'Model is 6\'0" wearing size L (Pro Stadium Athletic Length)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White / Crimson Accents', hex: '#FFFFFF' }
    ]
  }
];

export const BRAND_PILLARS: BrandPillar[] = [
  {
    title: 'FAMILY',
    description: 'We are more than a brand; we are a tight-knit family of visionaries and athletes pushing boundaries together.',
    icon: 'Users',
    bgQuote: 'SUPPORT'
  },
  {
    title: 'DISCIPLINE',
    description: 'Commitment to the sweat, the practice, and the grind. Out-working limitations is our standard protocol.',
    icon: 'Shield',
    bgQuote: 'GRIND'
  },
  {
    title: 'SPORTS',
    description: 'Deeply inspired by classic team athletic structures, stadium tragedies, and the competitive flame of city legacy.',
    icon: 'Trophy',
    bgQuote: 'WIN'
  },
  {
    title: 'COMMUNITY',
    description: 'Rooted directly in our streets, celebrating urban art, local creators, skate parks, and midnight courts.',
    icon: 'Handshake',
    bgQuote: 'LOCAL'
  },
  {
    title: 'LEGACY',
    description: 'Built different, destined for more. Stamping our mark across history and inspiring the next generational shift.',
    icon: 'Flame',
    bgQuote: 'FOREVER'
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Marcus K.',
    rating: 5,
    date: 'Jan 24, 2026',
    comment: 'The weight of the 201 Hoodie is unreal. Feels like a custom designer piece. The Carolina Blue color is super vibrant and looks incredible under neon lights.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'rev-2',
    author: 'Elena R.',
    rating: 5,
    date: 'Feb 15, 2026',
    comment: 'Copped the Varsity Jacket. The Melton wool is thick and premium, and the chenille patches are stitched flawlessly. Definitely feels like official premium team gear!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  }
];
