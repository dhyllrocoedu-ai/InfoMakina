import { pexels } from '@/data/images';
import type { ContentItem } from '@/types';

export const lensItems: ContentItem[] = [
  {
    id: 'lens-sony-2470gm2',
    type: 'lens',
    title: 'Sony FE 24-70mm f/2.8 GM II',
    subtitle: 'Standard Zoom · Sony E-mount',
    description:
      'Sony\'s flagship standard zoom delivers exceptional sharpness and beautiful bokeh in a compact, lightweight design — the workhorse lens for professionals.',
    imageUrl: pexels(1766838),
    category: 'zoom',
    brand: 'Sony',
    featured: true,
    specifications: [
      { label: 'Mount', value: 'Sony E-mount' },
      { label: 'Focal Length', value: '24-70mm' },
      { label: 'Aperture', value: 'f/2.8 constant' },
      { label: 'Elements', value: '20 elements / 15 groups' },
      { label: 'Weight', value: '695g' },
      { label: 'Filter', value: '82mm' },
    ],
    facts: [
      { id: 'f1', title: 'GM quality', description: 'G Master series with XA elements for supreme resolution.' },
    ],
    timeline: [
      { year: 2022, title: 'GM II released', description: 'Second generation with improved optics and lighter build.' },
    ],
    tags: ['zoom', 'sony', 'standard', 'professional', 'gm'],
  },
  {
    id: 'lens-canon-rf50',
    type: 'lens',
    title: 'Canon RF 50mm f/1.2L USM',
    subtitle: 'Prime · Canon RF-mount',
    description:
      'A legendary 50mm prime with an ultra-fast f/1.2 aperture, delivering creamy bokeh and stunning low-light performance for Canon R system users.',
    imageUrl: pexels(1983037),
    category: 'prime',
    brand: 'Canon',
    featured: true,
    specifications: [
      { label: 'Mount', value: 'Canon RF-mount' },
      { label: 'Focal Length', value: '50mm' },
      { label: 'Aperture', value: 'f/1.2' },
      { label: 'Elements', value: '15 elements / 9 groups' },
      { label: 'Weight', value: '950g' },
      { label: 'Filter', value: '77mm' },
    ],
    facts: [
      { id: 'f1', title: 'f/1.2 legend', description: 'One of the fastest autofocus lenses ever made.' },
    ],
    timeline: [
      { year: 2018, title: 'RF 50mm f/1.2L launched', description: 'First lens to showcase RF mount potential.' },
    ],
    tags: ['prime', 'canon', '50mm', 'fast-aperture', 'bokeh'],
  },
  {
    id: 'lens-nikon-z70200',
    type: 'lens',
    title: 'Nikon Z 70-200mm f/2.8 VR S',
    subtitle: 'Telephoto Zoom · Nikon Z-mount',
    description:
      'Nikon\'s professional telephoto zoom with vibration reduction and a fast f/2.8 aperture — essential for sports, wildlife, and events.',
    imageUrl: pexels(273209),
    category: 'telephoto',
    brand: 'Nikon',
    specifications: [
      { label: 'Mount', value: 'Nikon Z-mount' },
      { label: 'Focal Length', value: '70-200mm' },
      { label: 'Aperture', value: 'f/2.8 constant' },
      { label: 'VR', value: 'Up to 5.5 stops' },
      { label: 'Weight', value: '1360g' },
      { label: 'Filter', value: '77mm' },
    ],
    facts: [
      { id: 'f1', title: 'S-Line optics', description: 'Nikon\'s highest optical standard for Z-mount lenses.' },
    ],
    timeline: [
      { year: 2020, title: 'Z 70-200mm launched', description: 'First pro telephoto for Z system.' },
    ],
    tags: ['telephoto', 'zoom', 'nikon', 'sports', 'wildlife'],
  },
  {
    id: 'lens-sigma-35art',
    type: 'lens',
    title: 'Sigma 35mm f/1.4 DG DN Art',
    subtitle: 'Wide Prime · Sony E / L-mount',
    description:
      'Sigma\'s Art series 35mm delivers exceptional sharpness and character at a fraction of the price of native lenses — a favorite among enthusiasts.',
    imageUrl: pexels(996512),
    category: 'wide-angle',
    brand: 'Sigma',
    featured: true,
    specifications: [
      { label: 'Mount', value: 'Sony E / L-mount' },
      { label: 'Focal Length', value: '35mm' },
      { label: 'Aperture', value: 'f/1.4' },
      { label: 'Elements', value: '15 elements / 11 groups' },
      { label: 'Weight', value: '645g' },
      { label: 'Filter', value: '67mm' },
    ],
    facts: [
      { id: 'f1', title: 'Art series DNA', description: 'Designed for maximum optical performance over compactness.' },
    ],
    timeline: [
      { year: 2021, title: 'DG DN version released', description: 'Mirrorless-optimized redesign.' },
    ],
    tags: ['prime', 'sigma', '35mm', 'wide-angle', 'art'],
  },
  {
    id: 'lens-fuji-56f12',
    type: 'lens',
    title: 'Fujifilm XF 56mm f/1.2 R WR',
    subtitle: 'Portrait Prime · Fujifilm X-mount',
    description:
      'The ultimate portrait lens for Fujifilm shooters — an 85mm equivalent with f/1.2 aperture for dreamy subject separation and beautiful skin tones.',
    imageUrl: pexels(1366919),
    category: 'prime',
    brand: 'Fujifilm',
    specifications: [
      { label: 'Mount', value: 'Fujifilm X-mount' },
      { label: 'Focal Length', value: '56mm (85mm eq.)' },
      { label: 'Aperture', value: 'f/1.2' },
      { label: 'Elements', value: '11 elements / 8 groups' },
      { label: 'Weight', value: '445g' },
      { label: 'Filter', value: '62mm' },
    ],
    facts: [
      { id: 'f1', title: 'Portrait perfection', description: 'Designed specifically for flattering portrait rendering.' },
    ],
    timeline: [
      { year: 2022, title: 'WR version launched', description: 'Weather-resistant update to the classic.' },
    ],
    tags: ['prime', 'fujifilm', 'portrait', '85mm', 'fast-aperture'],
  },
  {
    id: 'lens-laowa-24probe',
    type: 'lens',
    title: 'Laowa 24mm f/14 2x Macro Probe',
    subtitle: 'Specialty Macro · Various Mounts',
    description:
      'A unique probe-style macro lens with 2x magnification and a long, slender barrel — perfect for creative close-ups of insects, flowers, and textures.',
    imageUrl: pexels(1595391),
    category: 'macro',
    brand: 'Laowa',
    specifications: [
      { label: 'Mount', value: 'Sony E / Canon RF / Nikon Z' },
      { label: 'Focal Length', value: '24mm' },
      { label: 'Aperture', value: 'f/14' },
      { label: 'Magnification', value: '2x' },
      { label: 'Length', value: '40cm probe' },
      { label: 'Focus', value: 'Manual only' },
    ],
    facts: [
      { id: 'f1', title: 'Probe design', description: 'Long barrel lets you get close without disturbing subjects.' },
    ],
    timeline: [
      { year: 2018, title: 'Probe lens launched', description: 'Venus Optics introduces unique macro solution.' },
    ],
    tags: ['macro', 'laowa', 'specialty', 'probe', 'creative'],
  },
];