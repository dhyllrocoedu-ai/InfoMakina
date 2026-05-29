import { img } from '@/data/images';
import { applyItemImages } from '@/data/itemImages';
import { engineItems } from '@/data/items-engines';
import { partItems } from '@/data/items-parts';
import { vehicleItems } from '@/data/items-vehicles';
import type { BrowseCategory, ContentItem, ContentType, Trivia } from '@/types';

const coreItems: ContentItem[] = [
  {
    id: 'vehicle-tesla-model-s',
    type: 'vehicle',
    title: 'Tesla Model S',
    subtitle: 'Electric Sedan · United States',
    description:
      'The Tesla Model S redefined the electric sedan segment with long-range battery technology, over-the-air updates, and performance that rivals supercars.',
    imageUrl: img('1560952630-979a3b6d0a81'),
    category: 'electric',
    region: 'americas',
    brand: 'Tesla',
    featured: true,
    specifications: [
      { label: 'Power', value: '670 hp (Plaid)' },
      { label: 'Range', value: '~405 miles EPA' },
      { label: '0–60 mph', value: '1.99 s (Plaid)' },
      { label: 'Drivetrain', value: 'Dual / Tri motor AWD' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'First mass-market EV sedan',
        description: 'Launched in 2012, it proved electric cars could be desirable luxury products.',
      },
      {
        id: 'f2',
        title: 'Ludicrous Mode',
        description: 'Introduced software-limited acceleration modes that became a cultural phenomenon.',
      },
    ],
    timeline: [
      { year: 2012, title: 'Model S launch', description: 'First deliveries in the United States.' },
      { year: 2021, title: 'Plaid variant', description: 'Tri-motor Plaid becomes flagship performance trim.' },
    ],
    tags: ['electric', 'sedan', 'tesla', 'battery'],
  },
  {
    id: 'vehicle-porsche-911',
    type: 'vehicle',
    title: 'Porsche 911',
    subtitle: 'Sports Car · Germany',
    description:
      'Over six decades, the 911 has maintained its rear-engine layout while evolving into one of the most refined sports cars ever built.',
    imageUrl: img('1503376780353-7e915d9dfa58'),
    category: 'cars',
    region: 'europe',
    brand: 'Porsche',
    featured: true,
    specifications: [
      { label: 'Engine', value: '3.0L twin-turbo flat-6' },
      { label: 'Power', value: '379–640 hp' },
      { label: 'Layout', value: 'Rear-engine RWD/AWD' },
      { label: 'Transmission', value: '8-speed PDK / 7-speed manual' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Iconic silhouette',
        description: 'The 911 profile has remained recognizable since 1963.',
      },
    ],
    timeline: [
      { year: 1963, title: '901 introduced', description: 'Renamed 911 after Peugeot naming conflict.' },
      { year: 2019, title: '992 generation', description: 'Wider body, new interior, hybrid-ready platform.' },
    ],
    tags: ['sports', 'porsche', 'flat-six', 'germany'],
  },
  {
    id: 'vehicle-shinkansen',
    type: 'vehicle',
    title: 'Shinkansen (Bullet Train)',
    subtitle: 'High-Speed Rail · Japan',
    description:
      'Japan\'s Shinkansen network pioneered dedicated high-speed rail with exceptional punctuality and safety records since 1964.',
    imageUrl: img('1544629907-80a29c7524aa'),
    category: 'trains',
    region: 'asia',
    brand: 'JR Central',
    featured: true,
    specifications: [
      { label: 'Top speed', value: '320 km/h (N700S)' },
      { label: 'Network', value: '2,700+ km' },
      { label: 'Power', value: '25 kV AC overhead' },
      { label: 'Capacity', value: 'Up to 1,323 passengers' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Zero passenger fatalities',
        description: 'No passenger deaths from derailments in Shinkansen history.',
      },
    ],
    timeline: [
      { year: 1964, title: 'Tokaido Shinkansen', description: 'Opened for Tokyo Olympics.' },
      { year: 2020, title: 'N700S debut', description: 'Next-gen train with improved efficiency.' },
    ],
    tags: ['train', 'japan', 'rail', 'high-speed'],
  },
  {
    id: 'engine-v8-hemi',
    type: 'engine',
    title: 'Hemi V8',
    subtitle: 'Gasoline · Pushrod',
    description:
      'Chrysler\'s Hemi engines use hemispherical combustion chambers for efficient breathing and distinctive power delivery in muscle cars and trucks.',
    imageUrl: img('1486262715619-67db85f0f4a0'),
    category: 'gasoline',
    region: 'americas',
    featured: true,
    specifications: [
      { label: 'Displacement', value: '5.7L – 6.4L' },
      { label: 'Valvetrain', value: 'OHV pushrod' },
      { label: 'Power', value: '370–485 hp' },
      { label: 'Fuel', value: 'Gasoline' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Hemispherical heads',
        description: 'Dome-shaped chambers allow larger valves and centralized spark plug.',
      },
    ],
    timeline: [
      { year: 1951, title: 'FirePower V8', description: 'First Chrysler Hemi for passenger cars.' },
      { year: 2003, title: 'Modern 5.7L Hemi', description: 'Revived for Ram and performance models.' },
    ],
    tags: ['v8', 'hemi', 'gasoline', 'muscle'],
  },
  {
    id: 'engine-wankel-rotary',
    type: 'engine',
    title: 'Wankel Rotary Engine',
    subtitle: 'Rotary · Compact',
    description:
      'The rotary engine uses a triangular rotor instead of pistons, producing high power-to-weight ratios with fewer moving parts.',
    imageUrl: img('1617813486601-72d7e1b9e8b0'),
    category: 'rotary',
    region: 'asia',
    brand: 'Mazda',
    specifications: [
      { label: 'Rotors', value: '2 (13B) / 4 (26B)' },
      { label: 'Displacement', value: '1.3L (13B effective)' },
      { label: 'Power', value: '130–280 hp' },
      { label: 'Layout', value: 'Compact, low vibration' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Mazda RX-7 / RX-8',
        description: 'Rotary power defined Mazda sports cars for decades.',
      },
    ],
    timeline: [
      { year: 1967, title: 'Cosmo Sport', description: 'First mass-production rotary car.' },
      { year: 2012, title: 'RX-8 ends production', description: 'Last rotary passenger car until future EV hybrids.' },
    ],
    tags: ['rotary', 'mazda', 'wankel'],
  },
  {
    id: 'engine-turbofan',
    type: 'engine',
    title: 'High-Bypass Turbofan',
    subtitle: 'Jet Engine · Aviation',
    description:
      'Modern airliners use high-bypass turbofans where most thrust comes from a large fan driven by a gas turbine core, improving fuel efficiency.',
    imageUrl: img('1436491865332-7a61a109cc05'),
    category: 'jet',
    region: 'global',
    brand: 'GE / Rolls-Royce / Pratt & Whitney',
    featured: true,
    specifications: [
      { label: 'Bypass ratio', value: '9:1 – 12:1' },
      { label: 'Thrust', value: '24,000–115,000 lbf' },
      { label: 'Applications', value: 'Boeing 787, Airbus A350' },
      { label: 'Fuel', value: 'Jet-A / Jet-A1' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Fan does most work',
        description: 'Up to 90% of thrust can come from the bypass stream, not the core jet.',
      },
    ],
    timeline: [
      { year: 1970, title: 'High-bypass era', description: 'JT9D on Boeing 747 sets template.' },
      { year: 2011, title: 'GE9X development', description: 'Largest jet engine for 777X.' },
    ],
    tags: ['jet', 'aviation', 'turbofan'],
  },
  {
    id: 'part-turbocharger',
    type: 'part',
    title: 'Turbocharger',
    subtitle: 'Forced Induction · Engine Component',
    description:
      'A turbocharger uses exhaust gases to spin a turbine that compresses intake air, increasing power without significantly enlarging engine displacement.',
    imageUrl: img('1621905252507-b354fc9b6b0b'),
    category: 'turbocharged',
    specifications: [
      { label: 'Components', value: 'Turbine, compressor, wastegate' },
      { label: 'Boost', value: '6–30+ psi typical' },
      { label: 'Lag', value: 'Reduced with twin-scroll / VGT' },
      { label: 'Cooling', value: 'Intercooler often required' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Swiss origins',
        description: 'Alfred Büchi patented the turbocharger in 1905.',
      },
    ],
    timeline: [
      { year: 1962, title: 'Oldsmobile Jetfire', description: 'First turbocharged production car in the US.' },
      { year: 1978, title: 'Mercedes diesel turbo', description: 'Popularized turbo diesels in passenger cars.' },
    ],
    tags: ['turbo', 'forced-induction', 'component'],
  },
  {
    id: 'part-crankshaft',
    type: 'part',
    title: 'Crankshaft',
    subtitle: 'Powertrain · Rotating Assembly',
    description:
      'The crankshaft converts reciprocating piston motion into rotational torque that drives the transmission and wheels.',
    imageUrl: img('1558618666-fcd25c85cd64'),
    category: 'gasoline',
    specifications: [
      { label: 'Material', value: 'Forged steel / cast iron' },
      { label: 'Journals', value: 'Main & rod bearings' },
      { label: 'Balance', value: 'Counterweights, harmonic damper' },
      { label: 'Stroke', value: 'Defines engine displacement' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Precision machining',
        description: 'Journal tolerances measured in thousandths of an inch.',
      },
    ],
    timeline: [
      { year: 1885, title: 'Early crank designs', description: 'Refined with internal combustion engines.' },
    ],
    tags: ['crankshaft', 'piston', 'powertrain'],
  },
  {
    id: 'vehicle-harley-davidson',
    type: 'vehicle',
    title: 'Harley-Davidson Cruiser',
    subtitle: 'Motorcycle · United States',
    description:
      'Harley-Davidson cruisers represent American motorcycle culture with V-twin engines, distinctive exhaust note, and touring heritage.',
    imageUrl: img('1558981403-c5f9899a8ee3'),
    category: 'motorcycles',
    region: 'americas',
    brand: 'Harley-Davidson',
    specifications: [
      { label: 'Engine', value: 'Milwaukee-Eight V-twin' },
      { label: 'Displacement', value: '107–117 cu in' },
      { label: 'Torque', value: '110–125 lb-ft' },
      { label: 'Style', value: 'Cruiser / touring' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Founded 1903',
        description: 'One of two American motorcycle brands to survive the Great Depression.',
      },
    ],
    timeline: [
      { year: 1903, title: 'Company founded', description: 'Milwaukee, Wisconsin workshop.' },
    ],
    tags: ['motorcycle', 'cruiser', 'v-twin'],
  },
  {
    id: 'vehicle-container-ship',
    type: 'vehicle',
    title: 'Ultra Large Container Ship',
    subtitle: 'Marine Vessel · Global Trade',
    description:
      'Modern container ships move thousands of TEUs across oceans, forming the backbone of international logistics and commerce.',
    imageUrl: img('1494419894631-677524b9f303'),
    category: 'ships',
    region: 'global',
    specifications: [
      { label: 'Capacity', value: '20,000+ TEU' },
      { label: 'Length', value: '400 m class' },
      { label: 'Propulsion', value: 'Two-stroke diesel' },
      { label: 'Crew', value: '~20–25 officers and crew' },
    ],
    facts: [
      {
        id: 'f1',
        title: 'Ever Given incident',
        description: '2021 Suez Canal blockage highlighted global supply chain dependence.',
      },
    ],
    timeline: [
      { year: 1956, title: 'Containerization', description: 'Malcom McLean revolutionizes shipping.' },
    ],
    tags: ['ship', 'marine', 'logistics'],
  },
];

const rawContentItems: ContentItem[] = [
  ...coreItems,
  ...vehicleItems,
  ...engineItems,
  ...partItems,
];

export const contentItems: ContentItem[] = applyItemImages(rawContentItems);

export const browseCategories: BrowseCategory[] = [
  { id: 'cat-cars', label: 'Cars', icon: 'car-sport', type: 'vehicle', filterValue: 'cars' },
  { id: 'cat-suvs', label: 'SUVs', icon: 'car', type: 'vehicle', filterValue: 'suvs' },
  { id: 'cat-trucks', label: 'Trucks', icon: 'bus', type: 'vehicle', filterValue: 'trucks' },
  { id: 'cat-motorcycles', label: 'Motorcycles', icon: 'bicycle', type: 'vehicle', filterValue: 'motorcycles' },
  { id: 'cat-trains', label: 'Trains', icon: 'train', type: 'vehicle', filterValue: 'trains' },
  { id: 'cat-aircraft', label: 'Aircraft', icon: 'airplane', type: 'vehicle', filterValue: 'aircraft' },
  { id: 'cat-ships', label: 'Ships', icon: 'boat', type: 'vehicle', filterValue: 'ships' },
  { id: 'cat-electric', label: 'Electric', icon: 'flash', type: 'vehicle', filterValue: 'electric' },
  { id: 'eng-gasoline', label: 'Gasoline', icon: 'flame', type: 'engine', filterValue: 'gasoline' },
  { id: 'eng-diesel', label: 'Diesel', icon: 'water', type: 'engine', filterValue: 'diesel' },
  { id: 'eng-turbo', label: 'Turbocharged', icon: 'speedometer', type: 'engine', filterValue: 'turbocharged' },
  { id: 'eng-rotary', label: 'Rotary', icon: 'sync', type: 'engine', filterValue: 'rotary' },
  { id: 'eng-jet', label: 'Jet Engines', icon: 'rocket', type: 'engine', filterValue: 'jet' },
  { id: 'reg-europe', label: 'Europe', icon: 'globe', type: 'region', filterValue: 'europe' },
  { id: 'reg-asia', label: 'Asia', icon: 'globe', type: 'region', filterValue: 'asia' },
  { id: 'reg-americas', label: 'Americas', icon: 'globe', type: 'region', filterValue: 'americas' },
  { id: 'cat-military', label: 'Military', icon: 'shield', type: 'vehicle', filterValue: 'military' },
  { id: 'cat-hybrid', label: 'Hybrid', icon: 'leaf', type: 'vehicle', filterValue: 'hybrid' },
  { id: 'cat-buses', label: 'Buses', icon: 'bus', type: 'vehicle', filterValue: 'buses' },
  { id: 'cat-parts', label: 'Components', icon: 'cog', type: 'part', filterValue: 'all' },
  { id: 'eng-electric', label: 'Electric Motors', icon: 'flash', type: 'engine', filterValue: 'electric' },
  { id: 'eng-hybrid', label: 'Hybrid Systems', icon: 'git-merge', type: 'engine', filterValue: 'hybrid' },
  { id: 'eng-steam', label: 'Steam', icon: 'cloud', type: 'engine', filterValue: 'steam' },
];

export type HomeSection = {
  id: string;
  title: string;
  type?: ContentType;
  featured?: boolean;
};

export const homeSections: HomeSection[] = [
  { id: 'featured', title: 'Featured picks', featured: true },
  { id: 'vehicles', title: 'Vehicles', type: 'vehicle' },
  { id: 'engines', title: 'Engines', type: 'engine' },
  { id: 'parts', title: 'Components & parts', type: 'part' },
];

export function getContentById(id: string): ContentItem | undefined {
  return contentItems.find((item) => item.id === id);
}

export function searchContent(query: string, typeFilter?: ContentType): ContentItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return contentItems.filter((i) => !typeFilter || i.type === typeFilter);

  return contentItems.filter((item) => {
    if (typeFilter && item.type !== typeFilter) return false;
    const haystack = [
      item.title,
      item.subtitle,
      item.description,
      item.brand,
      item.category,
      ...item.tags,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterContent(options: {
  category?: string;
  type?: ContentType;
  region?: string;
  featured?: boolean;
}): ContentItem[] {
  return contentItems.filter((item) => {
    if (options.featured && !item.featured) return false;
    if (options.type && item.type !== options.type) return false;
    if (options.region && item.region !== options.region) return false;
    if (options.category && item.category !== options.category) return false;
    return true;
  });
}

export function getItemsForHomeSection(section: HomeSection, limit = 8): ContentItem[] {
  let pool: ContentItem[];
  if (section.featured) pool = filterContent({ featured: true });
  else if (section.type) pool = filterContent({ type: section.type });
  else pool = [...contentItems];

  // Newer items are appended last — show them first on Home.
  return [...pool].reverse().slice(0, limit);
}

export function getTotalContentCount() {
  return contentItems.length;
}

export function getRelatedContent(item: ContentItem, limit = 6): ContentItem[] {
  const seen = new Set<string>([item.id]);
  const result: ContentItem[] = [];

  const add = (candidate: ContentItem | undefined) => {
    if (!candidate || seen.has(candidate.id) || result.length >= limit) return;
    seen.add(candidate.id);
    result.push(candidate);
  };

  for (const id of item.relatedIds ?? []) {
    add(getContentById(id));
  }

  const tagSet = new Set(item.tags);
  for (const other of contentItems) {
    if (result.length >= limit) break;
    if (other.tags.some((t) => tagSet.has(t))) add(other);
  }

  return result;
}

export function getRandomTrivia(): { item: ContentItem; trivia: Trivia } | null {
  const withTrivia = contentItems.filter((i) => i.trivia);
  if (!withTrivia.length) return null;
  const item = withTrivia[Math.floor(Math.random() * withTrivia.length)];
  return item.trivia ? { item, trivia: item.trivia } : null;
}

export function getExploreStats() {
  return [
    { id: 'vehicles', label: 'Vehicles', icon: 'car-sport' as const, type: 'vehicle' as ContentType },
    { id: 'engines', label: 'Engines', icon: 'flash' as const, type: 'engine' as ContentType },
    { id: 'parts', label: 'Parts', icon: 'cog' as const, type: 'part' as ContentType },
  ].map((s) => ({
    ...s,
    count: filterContent({ type: s.type }).length,
  }));
}
