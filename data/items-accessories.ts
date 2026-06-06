import { pexels } from '@/data/images';
import type { ContentItem } from '@/types';

export const accessoryItems: ContentItem[] = [
  {
    id: 'accessory-manfrotto-055',
    type: 'accessory',
    title: 'Manfrotto 055 Carbon Fiber Tripod',
    subtitle: 'Tripod · Manfrotto',
    description:
      'A professional-grade carbon fiber tripod with exceptional stability and a 90° center column — the foundation for sharp landscape and studio work.',
    imageUrl: pexels(1766838),
    category: 'tripod',
    brand: 'Manfrotto',
    featured: true,
    specifications: [
      { label: 'Material', value: 'Carbon fiber' },
      { label: 'Max Height', value: '178cm' },
      { label: 'Folded', value: '61cm' },
      { label: 'Weight', value: '2.1kg' },
      { label: 'Load Capacity', value: '9kg' },
      { label: 'Sections', value: '4' },
    ],
    facts: [
      { id: 'f1', title: '90° column', description: 'Center column swings horizontal for macro and overhead shots.' },
    ],
    timeline: [
      { year: 2014, title: '055 series updated', description: 'Carbon fiber version with improved locking.' },
    ],
    tags: ['tripod', 'manfrotto', 'carbon-fiber', 'professional', 'landscape'],
  },
  {
    id: 'accessory-peak-design-everyday',
    type: 'accessory',
    title: 'Peak Design Everyday Backpack 30L',
    subtitle: 'Camera Bag · Peak Design',
    description:
      'An award-winning camera backpack with FlexFold dividers, side access, and weatherproof construction — designed for photographers on the move.',
    imageUrl: pexels(1983037),
    category: 'bag',
    brand: 'Peak Design',
    featured: true,
    specifications: [
      { label: 'Capacity', value: '30L (20L also available)' },
      { label: 'Material', value: 'Weatherproof 400D nylon' },
      { label: 'Access', value: 'Side + top + rear' },
      { label: 'Dividers', value: 'FlexFold system' },
      { label: 'Weight', value: '1.74kg' },
      { label: 'Laptop', value: 'Up to 16"' },
    ],
    facts: [
      { id: 'f1', title: 'Kickstarter success', description: 'One of the most funded Kickstarter projects ever.' },
    ],
    timeline: [
      { year: 2016, title: 'Everyday line launched', description: 'Peak Design enters the camera bag market.' },
    ],
    tags: ['bag', 'peak-design', 'backpack', 'weatherproof', 'travel'],
  },
  {
    id: 'accessory-dji-rs3-pro',
    type: 'accessory',
    title: 'DJI RS 3 Pro',
    subtitle: 'Gimbal Stabilizer · DJI',
    description:
      'A professional 3-axis gimbal for mirrorless and cinema cameras with automated axis locks, LiDAR focusing, and 4.5kg payload capacity.',
    imageUrl: pexels(273209),
    category: 'gimbal',
    brand: 'DJI',
    specifications: [
      { label: 'Payload', value: '4.5kg' },
      { label: 'Battery', value: '12 hours' },
      { label: 'Weight', value: '1.5kg' },
      { label: 'Axis Locks', value: 'Automated' },
      { label: 'Focus', value: 'LiDAR AF support' },
      { label: 'Screen', value: '1.8" OLED touchscreen' },
    ],
    facts: [
      { id: 'f1', title: 'LiDAR focusing', description: 'Optional LiDAR module enables AF on manual lenses.' },
    ],
    timeline: [
      { year: 2022, title: 'RS 3 Pro launched', description: 'Successor to RS 2 with auto axis locks.' },
    ],
    tags: ['gimbal', 'dji', 'stabilizer', 'video', 'cinematography'],
  },
  {
    id: 'accessory-bw-nd-filter',
    type: 'accessory',
    title: 'B+W XS-Pro Clear MRC-Nano',
    subtitle: 'UV Protection Filter · B+W',
    description:
      'Premium German-made UV protection filter with multi-resistant nano coating — the best lens protection that doesn\'t compromise image quality.',
    imageUrl: pexels(996512),
    category: 'filter',
    brand: 'B+W',
    specifications: [
      { label: 'Sizes', value: '49mm – 95mm' },
      { label: 'Coating', value: 'MRC-Nano (16 layers)' },
      { label: 'Glass', value: 'Schott optical glass' },
      { label: 'Frame', value: 'Brass' },
      { label: 'Thickness', value: '3.4mm' },
      { label: 'Transmission', value: '99.5%' },
    ],
    facts: [
      { id: 'f1', title: 'Brass frame', description: 'Brass won\'t bind to lens threads like aluminum.' },
    ],
    timeline: [
      { year: 2012, title: 'XS-Pro line launched', description: 'Slim profile with front threads.' },
    ],
    tags: ['filter', 'bw', 'uv', 'protection', 'premium'],
  },
  {
    id: 'accessory-atomos-ninja-v',
    type: 'accessory',
    title: 'Atomos Ninja V+',
    subtitle: 'External Monitor/Recorder · Atomos',
    description:
      'A 5" HDR monitor and recorder that captures ProRes and DNxHR up to 8K — essential for filmmakers who need better monitoring and recording.',
    imageUrl: pexels(1366919),
    category: 'monitor',
    brand: 'Atomos',
    featured: true,
    specifications: [
      { label: 'Screen', value: '5" 1080p HDR' },
      { label: 'Brightness', value: '1000 nits' },
      { label: 'Recording', value: 'ProRes / DNxHR up to 8K' },
      { label: 'Input', value: 'HDMI 2.0' },
      { label: 'Storage', value: 'SSD / CFexpress' },
      { label: 'HDR', value: 'HLG / PQ / Dolby Vision' },
    ],
    facts: [
      { id: 'f1', title: 'ProRes RAW', description: 'Record RAW video from compatible cameras.' },
    ],
    timeline: [
      { year: 2021, title: 'Ninja V+ launched', description: '8K recording capability added.' },
    ],
    tags: ['monitor', 'atomos', 'recorder', 'video', 'hdr'],
  },
  {
    id: 'accessory-rode-videomic',
    type: 'accessory',
    title: 'RØDE VideoMic NTG',
    subtitle: 'Shotgun Microphone · RØDE',
    description:
      'A hybrid shotgun microphone for cameras and computers with auto-sensing output, safety channel, and broadcast-quality sound.',
    imageUrl: pexels(1595391),
    category: 'microphone',
    brand: 'RØDE',
    specifications: [
      { label: 'Type', value: 'Shotgun condenser' },
      { label: 'Output', value: '3.5mm / USB-C' },
      { label: 'Battery', value: '30+ hours' },
      { label: 'Weight', value: '94g' },
      { label: 'Polar Pattern', value: 'Supercardioid' },
      { label: 'Safety Channel', value: '-20dB duplicate' },
    ],
    facts: [
      { id: 'f1', title: 'Auto-sensing', description: 'Automatically switches between camera and USB output.' },
    ],
    timeline: [
      { year: 2019, title: 'VideoMic NTG launched', description: 'Hybrid design bridges camera and desktop use.' },
    ],
    tags: ['microphone', 'rode', 'shotgun', 'audio', 'video'],
  },
  {
    id: 'accessory-sony-tough-sd',
    type: 'accessory',
    title: 'Sony TOUGH SF-G 128GB',
    subtitle: 'SD Memory Card · Sony',
    description:
      'An ultra-rugged SD card with 300MB/s read speeds and a one-piece molded design — built for professionals who can\'t afford data loss.',
    imageUrl: pexels(1766838),
    category: 'memory-card',
    brand: 'Sony',
    specifications: [
      { label: 'Capacity', value: '32GB – 256GB' },
      { label: 'Read Speed', value: '300MB/s' },
      { label: 'Write Speed', value: '299MB/s' },
      { label: 'Class', value: 'UHS-II, V90' },
      { label: 'Build', value: 'One-piece molded' },
      { label: 'Durability', value: 'Waterproof, dustproof' },
    ],
    facts: [
      { id: 'f1', title: 'Ribless design', description: 'No write-protect switch or ribs — 18x stronger than standard SD.' },
    ],
    timeline: [
      { year: 2018, title: 'TOUGH series launched', description: 'Sony redefines SD card durability.' },
    ],
    tags: ['memory-card', 'sony', 'sd', 'uhs-ii', 'rugged'],
  },
];