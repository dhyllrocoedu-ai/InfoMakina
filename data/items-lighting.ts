import { pexels } from '@/data/images';
import type { ContentItem } from '@/types';

export const lightingItems: ContentItem[] = [
  {
    id: 'lighting-godox-ad600pro',
    type: 'lighting',
    title: 'Godox AD600 Pro',
    subtitle: 'Battery Strobe · Godox',
    description:
      'A powerful 600Ws battery-powered strobe with TTL and HSS — the go-to portable flash for location photographers who need studio power on the go.',
    imageUrl: pexels(1766838),
    category: 'strobe',
    brand: 'Godox',
    featured: true,
    specifications: [
      { label: 'Power', value: '600Ws' },
      { label: 'Battery', value: '2600mAh Li-ion' },
      { label: 'Recycle Time', value: '0.01–0.9s' },
      { label: 'Modeling Lamp', value: '38W LED' },
      { label: 'Weight', value: '2.9kg (with battery)' },
      { label: 'Mount', value: 'Bowens S-type' },
    ],
    facts: [
      { id: 'f1', title: 'TTL + HSS', description: 'Full auto exposure and high-speed sync up to 1/8000s.' },
    ],
    timeline: [
      { year: 2019, title: 'AD600 Pro launched', description: 'Professional upgrade to the popular AD600.' },
    ],
    tags: ['strobe', 'godox', 'portable', 'battery', 'ttl'],
  },
  {
    id: 'lighting-profoto-a10',
    type: 'lighting',
    title: 'Profoto A10',
    subtitle: 'On-Camera Flash · Profoto',
    description:
      'Profoto\'s premium on-camera flash with a round head for natural light fall-off, AirX Bluetooth, and the legendary Profoto light quality.',
    imageUrl: pexels(1983037),
    category: 'speedlight',
    brand: 'Profoto',
    featured: true,
    specifications: [
      { label: 'Power', value: '76Ws' },
      { label: 'Recycle Time', value: '0.05–1.0s' },
      { label: 'Battery', value: 'Li-ion (450 flashes)' },
      { label: 'Head', value: 'Round with magnetic mount' },
      { label: 'Weight', value: '530g' },
      { label: 'Connectivity', value: 'AirX Bluetooth' },
    ],
    facts: [
      { id: 'f1', title: 'Round head', description: 'Circular flash tube produces natural, soft light fall-off.' },
    ],
    timeline: [
      { year: 2020, title: 'A10 launched', description: 'Successor to A1 with Bluetooth and improved battery.' },
    ],
    tags: ['speedlight', 'profoto', 'on-camera', 'premium', 'bluetooth'],
  },
  {
    id: 'lighting-apanle-fal30',
    type: 'lighting',
    title: 'Aputure Amaran 200x S',
    subtitle: 'Bi-Color LED · Aputure',
    description:
      'A versatile bi-color LED panel with adjustable color temperature from 2700K to 6500K — perfect for video creators and hybrid shooters.',
    imageUrl: pexels(273209),
    category: 'continuous',
    brand: 'Aputure',
    specifications: [
      { label: 'Power', value: '200W' },
      { label: 'Color Temp', value: '2700K–6500K' },
      { label: 'CRI', value: '96+' },
      { label: 'TLCI', value: '95+' },
      { label: 'Weight', value: '1.6kg' },
      { label: 'Mount', value: 'Bowens S-type' },
    ],
    facts: [
      { id: 'f1', title: 'Sidus Link app', description: 'Control multiple lights wirelessly from your phone.' },
    ],
    timeline: [
      { year: 2021, title: '200x S released', description: 'Updated S version with improved output.' },
    ],
    tags: ['continuous', 'led', 'bi-color', 'video', 'aputure'],
  },
  {
    id: 'lighting-godox-sl60w',
    type: 'lighting',
    title: 'Godox SL-60W',
    subtitle: 'LED Video Light · Godox',
    description:
      'An affordable yet powerful 60W daylight LED video light with Bowens mount — the entry-level choice for content creators and YouTubers.',
    imageUrl: pexels(996512),
    category: 'led-panel',
    brand: 'Godox',
    specifications: [
      { label: 'Power', value: '60W' },
      { label: 'Color Temp', value: '5600K ±200K' },
      { label: 'CRI', value: '95+' },
      { label: 'TLCI', value: '93+' },
      { label: 'Weight', value: '1.7kg' },
      { label: 'Mount', value: 'Bowens S-type' },
    ],
    facts: [
      { id: 'f1', title: 'Budget king', description: 'Best value LED light for beginner video creators.' },
    ],
    timeline: [
      { year: 2017, title: 'SL-60W launched', description: 'Godox enters LED video light market.' },
    ],
    tags: ['led', 'continuous', 'budget', 'video', 'bowens'],
  },
  {
    id: 'lighting-westcott-umbrella',
    type: 'lighting',
    title: 'Westcott 43" Umbrella Kit',
    subtitle: 'Light Modifier · Westcott',
    description:
      'A classic shoot-through and reflective umbrella kit that transforms harsh flash into soft, flattering light — essential for any lighting setup.',
    imageUrl: pexels(1366919),
    category: 'umbrella',
    brand: 'Westcott',
    specifications: [
      { label: 'Size', value: '43 inches' },
      { label: 'Type', value: 'Shoot-through + reflective' },
      { label: 'Interior', value: 'White / silver' },
      { label: 'Shaft', value: '8mm metal' },
      { label: 'Weight', value: '340g' },
      { label: 'Folded', value: '60cm' },
    ],
    facts: [
      { id: 'f1', title: 'Dual mode', description: 'Use as shoot-through for softer light or reflective for more output.' },
    ],
    timeline: [
      { year: 2015, title: 'Kit released', description: 'Popular starter modifier kit.' },
    ],
    tags: ['umbrella', 'modifier', 'soft-light', 'beginner', 'portable'],
  },
  {
    id: 'lighting-lastolite-reflector',
    type: 'lighting',
    title: 'Lastolite TriFlip 8:1 Reflector',
    subtitle: 'Reflector · Lastolite',
    description:
      'A versatile 5-in-1 reflector with 8 surface combinations — the must-have tool for natural light photographers to fill, bounce, and shape light.',
    imageUrl: pexels(1595391),
    category: 'reflector',
    brand: 'Lastolite',
    specifications: [
      { label: 'Size', value: '75cm / 120cm' },
      { label: 'Surfaces', value: 'White, silver, gold, sunfire, black' },
      { label: 'Type', value: 'Collapsible' },
      { label: 'Folded', value: '30cm / 40cm' },
      { label: 'Weight', value: '400g / 600g' },
      { label: 'Handle', value: 'Ergonomic grip' },
    ],
    facts: [
      { id: 'f1', title: '8:1 ratio', description: 'TriFlip design offers 8 different lighting combinations.' },
    ],
    timeline: [
      { year: 2010, title: 'TriFlip launched', description: 'Innovative multi-surface reflector design.' },
    ],
    tags: ['reflector', 'natural-light', 'portable', 'fill-light', 'outdoor'],
  },
];