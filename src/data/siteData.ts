export type PageRoute =
  | 'home'
  | 'services'
  | 'oven-cleaning'
  | 'carpet-cleaning'
  | 'upholstery-cleaning'
  | 'end-of-tenancy'
  | 'gallery'
  | 'reviews'
  | 'contact';

export const BUSINESS_INFO = {
  name: 'Quality Clean UK',
  owner: 'Adam',
  established: '2014',
  phoneDisplay: '07703 468183',
  phoneHref: 'tel:07703468183',
  email: 'qualitycleanuk@hotmail.com',
  address: '67 Bachelor Gardens, Harrogate, North Yorkshire, HG1 3EA',
  hours: 'Monday – Sunday, 8:30 AM – 6:00 PM',
  facebookUrl: 'https://www.facebook.com/qualitycleanuk/',
  websiteUrl: 'https://qualitycleanuk.co.uk/',
  region: 'Yorkshire and the North East',
};

const RAW_BASE = (import.meta.env?.BASE_URL ?? './') as string;
const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

const assetUrl = (filename: string) => `${BASE_URL}assets/aistudio/${filename}`;

export const IMAGES = {
  logo: assetUrl('Glossy_Quality_Clean_Shield_Logo_78b0cd00.png'),
  heroVanDales: assetUrl(
    '219406192_2793736137513726_2463135111178377902_n-1536x1152_d00ffdc5.jpg'
  ),
  vanStoneHouseWide: assetUrl(
    '118304521_2546101585610517_2412357257636392900_n-pcl8mu09uw95cck2b40fv0mp07es16vide2arjjgqw_1753b8bd.jpg'
  ),
  vanStoneHouseSquare: assetUrl(
    '118304521_2546101585610517_2412357257636392900_n-pcl8mu07f6pf1ix65fn0p2lzp7vx9gefsrvminmyrs_ecaa5278.jpg'
  ),
  carpetWand: assetUrl('carpet-cleaning-1_fc1bf902.jpg'),
  endOfTenancyFloor: assetUrl('end-of-tenancy-cleaning_b29f2a2a.jpg'),
  rangeCookerClean: assetUrl(
    '110010762_3092034950911623_4736476801518530797_n-1024x767_dfd55a7d.jpg'
  ),
  landingBefore: assetUrl(
    '86766380_2720920934689695_2554640577656258560_n-1024x1024_308e6d81.jpg'
  ),
  landingAfter: assetUrl(
    '86484582_2720921051356350_592697030057394176_n-1024x1024_1a3df8fb.jpg'
  ),
  stairsClean: assetUrl(
    '124131994_3402603759854739_7386076241578446931_n-767x1024_53c767ae.jpg'
  ),
  loungeCarpetFireplace: assetUrl(
    '10989521_728373720611103_8102025084682219319_o-768x1024_7c7d0229.jpg'
  ),
  loungeCarpetSofas: assetUrl(
    '46125913_1911405225641274_5530816574618861568_n-768x1024_8018d7c6.jpg'
  ),
  doubleOvenBefore: assetUrl(
    '12402145_896451853803288_4391736413234664579_o-768x1024_53b893b9.jpg'
  ),
  doubleOvenAfter: assetUrl(
    '88321343_2761843467264108_8709194778564100096_n-768x1024_00ef28e7.jpg'
  ),
  singleOvenAfter: assetUrl(
    '123718772_3402605556521226_4967308848377429741_n-767x1024_fbc5cb2f.jpg'
  ),
};

export interface ServiceItem {
  id: PageRoute;
  index: string;
  title: string;
  shortTitle: string;
  priceLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  description: string[];
  processSteps: { title: string; detail: string }[];
  pricingTable: { item: string; price: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'oven-cleaning',
    index: '01',
    title: 'Oven, Hob & Extractor Cleaning',
    shortTitle: 'Oven Cleaning',
    priceLabel: 'From £25',
    summary:
      'Restore single ovens, double ovens, range cookers, hobs, and extractors to showroom condition without harsh lingering fumes.',
    image: IMAGES.rangeCookerClean,
    imageAlt: 'Sparkling clean black Bush dual-cavity range cooker and gas hob after deep cleaning',
    highlights: [
      'Single ovens from £25',
      'Hobs, pan supports & extractors',
      'Double ovens & range cookers',
      'Door glass & rack restoration',
    ],
    description: [
      'Baked-on carbon and grease build up fast and make every meal harder than it needs to be. Quality Clean UK strips down removable racks, trays, fan covers, knobs, and door panels to soak and deep clean every corner safely.',
      'Your oven is left gleaming inside and out—ready to cook in the moment we finish, with zero mess left behind on surrounding kitchen worktops or floors.',
    ],
    processSteps: [
      {
        title: 'Inspection & Floor Protection',
        detail: 'We protect surrounding worktops and flooring before checking seals, bulbs, and appliance functions.',
      },
      {
        title: 'Full Strip-Down & Degreasing',
        detail: 'Racks, side runners, burners, and glass panels are removed and deep cleaned separately to cut through burnt-on carbon.',
      },
      {
        title: 'Cavity & Door Glass Restoration',
        detail: 'Every internal wall, grill element surround, and glass layer is meticulously hand-finished until clear and bright.',
      },
      {
        title: 'Reassembly & Polish',
        detail: 'Control dials, stainless steel trim, and enamel fronts are polished and tested before final sign-off.',
      },
    ],
    pricingTable: [
      { item: 'Single Oven Deep Clean', price: 'From £25' },
      { item: 'Double Oven Deep Clean', price: 'Quote on request' },
      { item: 'Range Cooker (6–8 Burner)', price: 'Quote on request' },
      { item: 'Hob / Pan Supports Add-on', price: 'Small extra charge' },
      { item: 'Extractor Hood & Filters Add-on', price: 'Small extra charge' },
    ],
  },
  {
    id: 'carpet-cleaning',
    index: '02',
    title: 'Deep Carpet Cleaning',
    shortTitle: 'Carpet Cleaning',
    priceLabel: 'Tailored quotes',
    summary:
      'Hot-water extraction, targeted spot and stain treatment, and deodorising for lounges, bedrooms, landings, and stairs.',
    image: IMAGES.carpetWand,
    imageAlt: 'Quality Clean UK technician using an extraction wand to deep clean a grey carpet',
    highlights: [
      'Targeted spot & stain treatment',
      'Deodorising for lasting freshness',
      'High-traffic stairs & landings',
      'Safe for family homes & pets',
    ],
    description: [
      'Everyday foot traffic, muddy shoes, spills, and pets gradually trap grit and odours deep beneath the pile where normal vacuuming simply cannot reach.',
      'Our thorough extraction process lifts embedded dirt, treats stubborn marks individually, and finishes with deodoriser so your carpets look brighter, feel softer, and smell genuinely fresh again.',
    ],
    processSteps: [
      {
        title: 'Pre-Inspection & Stain Assessment',
        detail: 'We check carpet fibre type and identify heavy traffic lanes, pet marks, and food or drink spots.',
      },
      {
        title: 'Pre-Spray & Spot Treatment',
        detail: 'Targeted cleaning solutions break down oils, ground-in soil, and set-in stains prior to rinsing.',
      },
      {
        title: 'Deep Hot-Water Extraction',
        detail: 'High-powered rinse extraction flushes loosened dirt and residue straight out of the carpet pile.',
      },
      {
        title: 'Deodorising & Pile Grooming',
        detail: 'Carpets are deodorised for lasting freshness and groomed for an even, crisp finish.',
      },
    ],
    pricingTable: [
      { item: 'Single Bedroom / Lounge', price: 'Free tailored quote' },
      { item: 'Stairs & Landing', price: 'Free tailored quote' },
      { item: 'Whole-House Package', price: 'Bundle discount available' },
      { item: 'Stain & Deodoriser Treatment', price: 'Included with deep clean' },
    ],
  },
  {
    id: 'end-of-tenancy',
    index: '03',
    title: 'End of Tenancy & Commercial Cleans',
    shortTitle: 'End of Tenancy',
    priceLabel: 'Portfolio rates',
    summary:
      'Landlord-ready deep cleans, property handovers, commercial premises, and antibacterial sanitisation across Yorkshire and the North East.',
    image: IMAGES.endOfTenancyFloor,
    imageAlt: 'Cleaner mopping a bright hardwood floor during an end of tenancy property clean',
    highlights: [
      'Built for landlord & letting agent checks',
      'Trusted key drop-off & collection',
      'Single properties to full portfolios',
      'Commercial & antibacterial cleaning',
    ],
    description: [
      'Whether you are a tenant aiming to pass final inspection smoothly, a landlord turning around a rental between occupants, or a business maintaining premises, Quality Clean UK delivers thorough top-to-bottom results.',
      'Combine your end of tenancy clean with oven restoration and carpet extraction in one appointment—and with our flexible key-holding service, you do not even need to be there on the day.',
    ],
    processSteps: [
      {
        title: 'Flexible Key Arrangement',
        detail: 'Leave keys securely, arrange collection, or coordinate directly with your letting agent.',
      },
      {
        title: 'Kitchen & Bathroom Descale',
        detail: 'Worktops, cupboards, sinks, tiles, taps, baths, and shower screens deep cleaned and sanitised.',
      },
      {
        title: 'Floors, Skirting & Touchpoints',
        detail: 'Hard floors mopped, skirting boards and doors wiped, and high-touch areas antibacterially treated.',
      },
      {
        title: 'Optional Oven & Carpet Add-Ons',
        detail: 'Bundle showroom oven cleaning and deep carpet extraction for a complete handover finish.',
      },
    ],
    pricingTable: [
      { item: 'End of Tenancy Deep Clean', price: 'Free tailored quote' },
      { item: 'Move-In / Property Deep Clean', price: 'Free tailored quote' },
      { item: 'Commercial Premises & Offices', price: 'One-off or ongoing plans' },
      { item: 'Landlord Portfolio Contracts', price: 'Custom long-term rates' },
      { item: 'Antibacterial Sanitisation', price: 'Available on request' },
    ],
  },
  {
    id: 'upholstery-cleaning',
    index: '04',
    title: 'Upholstery & Leather Cleaning',
    shortTitle: 'Upholstery & Leather',
    priceLabel: 'From £15 / item',
    summary:
      'Gentle, restorative deep cleaning for fabric sofas, armchairs, dining chairs, and specialist leather suites.',
    image: IMAGES.loungeCarpetSofas,
    imageAlt: 'Deep cleaned living room carpet framed by upholstered fabric and leather sofas',
    highlights: [
      'From £15 per chair or item',
      'Fabric sofas & armchairs',
      'Specialist leather cleaning',
      'Odour & everyday soil removal',
    ],
    description: [
      'Sofas and dining chairs absorb years of body oils, spills, dust, and everyday wear. Replacing quality furniture is expensive—professional upholstery cleaning brings back colour, comfort, and freshness for a fraction of the cost.',
      'We tailor our cleaning method to your material, whether delicate woven fabric or smooth leather suites, lifting grime safely without over-wetting or damaging finishes.',
    ],
    processSteps: [
      {
        title: 'Fabric or Leather Testing',
        detail: 'We inspect seams, cushions, and dye stability to match the safest solution to your suite.',
      },
      {
        title: 'Pre-Treatment & Agitation',
        detail: 'Armrests, headrests, and spills receive careful spot treatment to release trapped oils.',
      },
      {
        title: 'Extraction or Conditioning',
        detail: 'Fabric is deep-rinsed and deodorised; leather is gently cleansed and nourished to stay supple.',
      },
      {
        title: 'Final Inspection',
        detail: 'Cushions are reset neatly and care advice is shared to help keep furniture fresh longer.',
      },
    ],
    pricingTable: [
      { item: 'Single Dining Chair / Armchair', price: 'From £15' },
      { item: 'Two-Seater / Three-Seater Sofa', price: 'Free tailored quote' },
      { item: 'Corner Suite / Full Lounge Set', price: 'Free tailored quote' },
      { item: 'Leather Suite Clean & Care', price: 'Quote on request' },
    ],
  },
];

export interface ReviewItem {
  name: string;
  service: string;
  location: string;
  quote: string;
  rating: number;
}

export const REVIEWS: ReviewItem[] = [
  {
    name: 'Licy Dorsey',
    service: 'Double Oven & Lounge Carpet',
    location: 'Harrogate',
    quote:
      'Quality Clean does exactly what the name suggests. Adam has transformed my revolting double oven to looking showroom clean and deep cleaned my lounge carpet which is now clean and fresh.',
    rating: 5,
  },
  {
    name: 'Abii Birks',
    service: 'Domestic Deep Clean',
    location: 'Yorkshire',
    quote:
      'Absolutely would recommend Quality Clean to everyone! So friendly and reasonably priced and I am absolutely overjoyed with the results! Thank you so much!!',
    rating: 5,
  },
  {
    name: 'David Charton',
    service: 'Carpets, Sofas & Oven',
    location: 'North Yorkshire',
    quote:
      'Adam has done work for us over the years. From carpet, sofas and oven cleaning he has always provided a first class service at the right price. Can only highly recommend.',
    rating: 5,
  },
  {
    name: 'Danni Watson',
    service: 'Carpet & Oven Clean',
    location: 'Harrogate area',
    quote:
      "What a fab job! Carpets look super clean and smell fresh and the oven looks like it's new! Amazing job. Thanks Adam.",
    rating: 5,
  },
  {
    name: 'Caroline Cinders',
    service: 'Carpet Cleaning',
    location: 'Yorkshire',
    quote: 'My carpets now look new again! Amazing, friendly service from Adam.',
    rating: 5,
  },
];

export interface BeforeAfterPair {
  id: string;
  label: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  quote: string;
  quoteAuthor: string;
}

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'carpet',
    label: 'Landing Carpet',
    title: 'Heavy stains lifted from a high-traffic landing',
    description:
      'Real Yorkshire customer job: ground-in traffic marks and brown staining near the doorway completely restored using targeted spot treatment and hot-water extraction.',
    beforeImage: IMAGES.landingBefore,
    afterImage: IMAGES.landingAfter,
    beforeAlt: 'Landing carpet before cleaning showing heavy brown stains and dirt near the doorway',
    afterAlt: 'The same landing carpet after Quality Clean UK deep extraction, bright and stain-free',
    quote: 'My carpets now look new again! Amazing, friendly service from Adam.',
    quoteAuthor: 'Caroline Cinders',
  },
  {
    id: 'oven',
    label: 'Double Oven',
    title: 'Double oven restored to showroom shine',
    description:
      'Full strip-down clean of oven racks, side runners, enamel walls, seals, and glass door panels—leaving every surface crisp and ready for everyday cooking.',
    beforeImage: IMAGES.doubleOvenBefore,
    afterImage: IMAGES.doubleOvenAfter,
    beforeAlt: 'Double oven prior to final deep clean finish showing grease residue along inner lip and racks',
    afterAlt: 'The same double oven after Quality Clean UK restoration, gleaming racks and clear glass door',
    quote:
      'Adam has transformed my revolting double oven to looking showroom clean and deep cleaned my lounge carpet which is now clean and fresh.',
    quoteAuthor: 'Licy Dorsey',
  },
];

export interface GalleryPhoto {
  id: string;
  category: 'ovens' | 'carpets' | 'van';
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'van-dales',
    category: 'van',
    title: 'On the road in Yorkshire',
    subtitle: 'Serving Harrogate, the Dales & North East',
    src: IMAGES.heroVanDales,
    alt: 'Quality Clean UK signwritten van parked overlooking rolling green Yorkshire countryside',
  },
  {
    id: 'range-cooker',
    category: 'ovens',
    title: 'Dual-Cavity Bush Range Cooker',
    subtitle: 'Oven, gas hob & pan supports deep cleaned',
    src: IMAGES.rangeCookerClean,
    alt: 'Sparkling black range cooker and clean gas burners after oven cleaning',
  },
  {
    id: 'landing-after',
    category: 'carpets',
    title: 'Hallway Landing — After',
    subtitle: 'Deep hot-water extraction & stain removal',
    src: IMAGES.landingAfter,
    alt: 'Bright freshly extracted hallway landing carpet after cleaning',
  },
  {
    id: 'landing-before',
    category: 'carpets',
    title: 'Hallway Landing — Before',
    subtitle: 'Heavy traffic dirt & doorway staining',
    src: IMAGES.landingBefore,
    alt: 'Stained hallway landing carpet before deep cleaning',
  },
  {
    id: 'stairs-clean',
    category: 'carpets',
    title: 'Carpeted Staircase Restoration',
    subtitle: 'High-traffic stair treads brightened',
    src: IMAGES.stairsClean,
    alt: 'Freshly cleaned carpeted staircase showing crisp extraction groom lines',
  },
  {
    id: 'single-oven',
    category: 'ovens',
    title: 'Single Fan Oven Restoration',
    subtitle: 'Crystal-clear door glass & gleaming racks',
    src: IMAGES.singleOvenAfter,
    alt: 'Spotless stainless steel single fan oven with open glass door and clean tray',
  },
  {
    id: 'double-oven-after',
    category: 'ovens',
    title: 'Double Oven — After',
    subtitle: 'Showroom shine ready to cook immediately',
    src: IMAGES.doubleOvenAfter,
    alt: 'Spotless open double oven with gleaming wire racks and clear inner glass',
  },
  {
    id: 'double-oven-before',
    category: 'ovens',
    title: 'Double Oven — Before Finishing',
    subtitle: 'Built-up residue removed throughout',
    src: IMAGES.doubleOvenBefore,
    alt: 'Double oven during cleaning before final polish and residue removal',
  },
  {
    id: 'lounge-fireplace',
    category: 'carpets',
    title: 'Living Room Carpet by Fireplace',
    subtitle: 'Deodorised & groomed for lasting freshness',
    src: IMAGES.loungeCarpetFireplace,
    alt: 'Freshly deep cleaned brown living room carpet in front of a gas fireplace',
  },
  {
    id: 'lounge-sofas',
    category: 'carpets',
    title: 'Lounge Carpet & Upholstery Care',
    subtitle: 'Notice the crisp clean line across the pile',
    src: IMAGES.loungeCarpetSofas,
    alt: 'Deep cleaned living room carpet between two sofas near a brick fireplace',
  },
  {
    id: 'carpet-wand',
    category: 'carpets',
    title: 'Commercial Extraction Equipment',
    subtitle: 'Pro-grade wand for deep fibre rinsing',
    src: IMAGES.carpetWand,
    alt: 'Technician operating a stainless steel extraction wand on a grey carpet',
  },
  {
    id: 'van-stone-house',
    category: 'van',
    title: 'Local Independent Service',
    subtitle: 'Fully equipped van direct to your door',
    src: IMAGES.vanStoneHouseWide,
    alt: 'Quality Clean UK van parked outside a traditional Yorkshire stone home',
  },
];

export const AREAS_COVERED = [
  'Harrogate',
  'Knaresborough',
  'Ripon',
  'Wetherby',
  'Leeds',
  'York',
  'Northallerton',
  'Yorkshire Dales',
  'North East England',
];
