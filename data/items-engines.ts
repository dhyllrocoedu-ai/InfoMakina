import { galleryPexels, pexels } from '@/data/images';
import type { ContentItem } from '@/types';

export const engineItems: ContentItem[] = [
  {
    id: 'engine-diesel-common-rail',
    type: 'engine',
    title: 'Common Rail Diesel',
    subtitle: 'Diesel · High Pressure Injection',
    description:
      'Common rail systems store fuel at extreme pressure and inject precise amounts per combustion cycle, improving efficiency and reducing noise.',
    imageUrl: pexels(162553),
    gallery: galleryPexels(162553, 2587463),
    category: 'diesel',
    region: 'europe',
    brand: 'Bosch / Delphi',
    featured: true,
    specifications: [
      { label: 'Rail pressure', value: '1,600–2,500 bar' },
      { label: 'Injection', value: 'Multiple pulses per stroke' },
      { label: 'Efficiency', value: '30–40% thermal' },
      { label: 'Emissions', value: 'DPF + SCR on modern units' },
    ],
    facts: [
      { id: 'f1', title: 'Pioneered in 1990s', description: 'Replaced mechanical injection pumps in passenger cars.' },
    ],
    timeline: [{ year: 1997, title: 'Mass adoption', description: 'Mercedes and VW deploy common rail diesels.' }],
    tags: ['diesel', 'injection', 'efficiency'],
    relatedIds: ['part-fuel-injector', 'vehicle-ford-f150'],
  },
  {
    id: 'engine-hybrid-system',
    type: 'engine',
    title: 'Hybrid Synergy Drive',
    subtitle: 'Hybrid · Power Split',
    description:
      'Toyota\'s hybrid system uses a planetary gearset to blend gasoline engine and motor power, enabling seamless transitions and regenerative braking.',
    imageUrl: pexels(7947984),
    gallery: galleryPexels(7947984, 162553),
    category: 'hybrid',
    region: 'asia',
    brand: 'Toyota',
    featured: true,
    specifications: [
      { label: 'Architecture', value: 'Power-split hybrid' },
      { label: 'Motors', value: 'MG1 generator + MG2 traction' },
      { label: 'Modes', value: 'EV, hybrid, engine-only' },
      { label: 'Recovery', value: 'Regenerative braking' },
    ],
    facts: [
      { id: 'f1', title: 'No plug required', description: 'Classic HSD charges battery through driving, not wall outlet.' },
    ],
    timeline: [{ year: 1997, title: 'Prius debut', description: 'First production Toyota hybrid system.' }],
    tags: ['hybrid', 'toyota', 'electric', 'regen'],
    relatedIds: ['vehicle-toyota-prius', 'part-crankshaft'],
  },
  {
    id: 'engine-supercharged-v8',
    type: 'engine',
    title: 'Supercharged V8',
    subtitle: 'Supercharged · Forced Induction',
    description:
      'A supercharger is belt-driven from the crankshaft, delivering instant boost without the lag typical of exhaust-driven turbos.',
    imageUrl: pexels(3802510),
    gallery: galleryPexels(3802510, 5178915),
    category: 'supercharged',
    region: 'americas',
    brand: 'GM / Jaguar / Mercedes-AMG',
    specifications: [
      { label: 'Boost', value: '6–12 psi typical' },
      { label: 'Drive', value: 'Crankshaft belt' },
      { label: 'Response', value: 'Immediate vs turbo lag' },
      { label: 'Use', value: 'Hellcat, AMG, Jaguar F-Type' },
    ],
    facts: [
      { id: 'f1', title: 'Roots vs Lysholm', description: 'Different supercharger designs trade efficiency for packaging.' },
    ],
    timeline: [{ year: 1921, title: 'Mercedes Kompressor', description: 'Early supercharged racing engines.' }],
    tags: ['supercharged', 'v8', 'forced-induction'],
    relatedIds: ['part-turbocharger', 'engine-v8-hemi'],
  },
  {
    id: 'engine-steam-locomotive',
    type: 'engine',
    title: 'Steam Locomotive Boiler',
    subtitle: 'Steam · External Combustion',
    description:
      'Steam engines boil water to produce high-pressure steam that pushes pistons or turbines, powering the Industrial Revolution and early railways.',
    imageUrl: pexels(2101541),
    gallery: galleryPexels(2101541, 12880129),
    category: 'steam',
    region: 'global',
    specifications: [
      { label: 'Pressure', value: '150–300 psi typical' },
      { label: 'Fuel', value: 'Coal / wood / oil' },
      { label: 'Efficiency', value: '~6–10% overall' },
      { label: 'Era', value: '1800s–mid 1900s' },
    ],
    facts: [
      { id: 'f1', title: 'Flying Scotsman', description: 'Famous locomotive still operated for heritage runs.' },
    ],
    timeline: [
      { year: 1804, title: 'First railway steam', description: 'Richard Trevithick demonstrates steam traction.' },
    ],
    tags: ['steam', 'train', 'history', 'rail'],
    relatedIds: ['vehicle-shinkansen'],
  },
  {
    id: 'engine-ev-motor',
    type: 'engine',
    title: 'Permanent Magnet AC Motor',
    subtitle: 'Electric Motor · Traction',
    description:
      'Modern EVs use compact, high-torque AC motors with inverter control to deliver instant acceleration and regenerative braking.',
    imageUrl: pexels(7947984),
    gallery: galleryPexels(7947984, 3061219),
    category: 'electric',
    region: 'global',
    featured: true,
    specifications: [
      { label: 'Torque', value: 'Instant peak from 0 rpm' },
      { label: 'Efficiency', value: '85–95%' },
      { label: 'Cooling', value: 'Liquid / air' },
      { label: 'Control', value: 'IGBT / SiC inverter' },
    ],
    facts: [
      { id: 'f1', title: 'One-speed gearbox', description: 'Most EVs use a single reduction gear, not multi-speed transmissions.' },
    ],
    timeline: [{ year: 2008, title: 'Roadster motor', description: 'Tesla proves AC induction and PM motors at scale.' }],
    tags: ['electric', 'motor', 'ev', 'battery'],
    relatedIds: ['vehicle-tesla-model-s', 'part-cooling-system'],
  },
];