export type ContentType = 'vehicle' | 'engine' | 'part';

export type VehicleCategory =
  | 'cars'
  | 'suvs'
  | 'trucks'
  | 'motorcycles'
  | 'buses'
  | 'trains'
  | 'aircraft'
  | 'ships'
  | 'military'
  | 'electric'
  | 'hybrid';

export type EngineCategory =
  | 'gasoline'
  | 'diesel'
  | 'electric'
  | 'hybrid'
  | 'turbocharged'
  | 'supercharged'
  | 'rotary'
  | 'jet'
  | 'steam';

export type Region = 'global' | 'europe' | 'asia' | 'americas' | 'africa' | 'oceania';

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

export interface Fact {
  id: string;
  title: string;
  description: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Trivia {
  question: string;
  answer: string;
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string | number;
  gallery?: (string | number)[];
  category: string;
  region?: Region;
  brand?: string;
  featured?: boolean;
  specifications: Specification[];
  facts: Fact[];
  timeline: TimelineEvent[];
  tags: string[];
  trivia?: Trivia;
  relatedIds?: string[];
}

export interface BrowseCategory {
  id: string;
  label: string;
  icon: string;
  type: 'vehicle' | 'engine' | 'region' | 'part';
  filterValue: string;
}
