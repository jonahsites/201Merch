/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, BrandPillar } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'jersey-201',
    name: '201 "BUILT DIFFERENT" Game Jersey',
    tagline: 'Fully customizable professional athletic mesh jersey.',
    category: 'sports',
    price: 85,
    description: 'Constructed from elite breathability athletic mesh with ribbed sports-striping, the 201 Game Jersey represents our athletic legacy. Includes dynamic Carolina Blue shadow numbers and custom embroidery. Features the authentic crown mark on the shoulder.',
    details: [
      '100% Breathable double-knit sports fabric',
      'Engineered rib knit neck and sleeve openings',
      'Woven brand jock-tag on bottom left hem',
      'Premium heat-transferred athletic graphics',
      'Dynamic fully customizable name and number'
    ],
    image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=500&h=500&q=80',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Jet Black / Carolina Blue', hex: '#0D0D0D' },
      { name: 'Silver / Carolina Blue', hex: '#C0C0C0' }
    ]
  },
  {
    id: 'hoodie-201',
    name: '201 CULTURE Heavyweight Hoodie',
    tagline: 'Oversized luxury street hoodie with brushed textures.',
    category: 'streetwear',
    price: 95,
    description: 'Crafted from ultra-dense 450GSM loopback cotton, this hoodie features drop-shoulder lines, double-dry cuffs, and the classic 201 CULTURE brush graphic. This heavy piece holds a boxy look that drops perfectly over any street layer.',
    details: [
      '450GSM Heavyweight dry-touch French Terry',
      'Distressed 201 CULTURE hand-brushed lettering',
      'No drawstrings for clean minimalist aesthetic',
      'Double-lined extra large hood structure',
      'Made in limited custom-dyed batches'
    ],
    image: '/src/assets/images/product_hoodie_1779897397745.png',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0D' }
    ]
  },
  {
    id: 'cap-201',
    name: '201 Pro Crown Snapback',
    tagline: 'Structured athletic crown snapback in midnight shade.',
    category: 'accessories',
    price: 40,
    description: 'Showcasing the iconic athletic 201 embroidering and crowned crest, this ultimate structured cap features standard 6-panel styling, deep crown profile, and a custom Carolina Blue under-visor lining.',
    details: [
      'Structured 6-panel high-profile cap',
      'Raised 3D wool-blend stitched typography',
      'Custom Carolina Blue under-brim accent',
      'Adjustable snapback strap closure',
      'Breathable embroidered top eyelets'
    ],
    image: '/src/assets/images/product_snapback_cap_1779897375875.png',
    sizes: ['One Size (OS)'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0D' }
    ]
  },
  {
    id: 'tshirt-201',
    name: '201 CULTURE Circular Crest Tee',
    tagline: 'Premium combed jersey flat-lay with the main logo crest.',
    category: 'legacy',
    price: 45,
    description: 'A street staple. Made with pre-shrank combed heavy cotton jersey with a loose relaxed draping. Showcases the primary circular 201 CULTURE crest on the front chest and the brand slogan across the reverse.',
    details: [
      '260GSM Thick combed ring-spun cotton',
      'Washed vintage black colorway',
      'Circular 201 CULTURE crest graphic',
      'Double-stitched thick crew-neck collar',
      'Silk-screen plastisol athletic-touch ink'
    ],
    image: '/src/assets/images/product_t_shirt_1779897417391.png',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Washed Black', hex: '#1A1A1A' }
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
    description: 'Deeply inspired by classic team athletic structures, stadium anthems, and the competitive flame of city legacy.',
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
    comment: 'Customized the Game Jersey with my high school basketball number and last name. The quality of the mesh and the ribbing is professional locker-room tier. One City, One Movement indeed!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'rev-3',
    author: 'Darnell W.',
    rating: 4.8,
    date: 'Mar 10, 2026',
    comment: 'Copped the Snapback cap. Stiff front crown, fits like a dream, and that double Carolina blue lining under the brim is such a slick premium detail. Absolute heaters!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];
