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

// ─── Profile Types ───────────────────────────────────────────────

export type AccountVisibility = 'public' | 'private' | 'hidden';
export type AppTheme = 'light' | 'dark' | 'system';
export type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
export type VerificationStatus = 'verified' | 'pending' | 'unverified';

export interface UserProfile {
  // Identity & Public Details
  displayName: string;
  username: string;
  firstName: string;
  lastName: string;
  bio: string;
  photoURL?: string;
  verificationStatus: VerificationStatus;

  // Contact & Account Credentials
  email: string;
  emailVerified: boolean;
  phone?: string;
  phoneVerified: boolean;

  // Preferences & App Settings
  theme: AppTheme;
  language: string;
  timezone: string;
  dateFormat: DateFormat;
  currency: string;
  metricUnits: boolean;

  // Privacy & Authorization Control
  visibility: AccountVisibility;
  allowProfileDiscovery: boolean;
  showActivityStatus: boolean;

  // Notifications Hub
  notifications: NotificationPreferences;

  // OAuth Connections
  connectedAccounts: ConnectedAccount[];

  // Metadata
  createdAt?: number;
  updatedAt?: number;
}

export interface NotificationPreferences {
  pushEnabled: boolean;
  emailDigests: boolean;
  smsAlerts: boolean;
  marketingUpdates: boolean;
  transactionalAlerts: boolean;
  securityAlerts: boolean;
  contentUpdates: boolean;
  communityNotifications: boolean;
}

export interface ConnectedAccount {
  provider: 'google' | 'apple' | 'facebook' | 'github';
  connectedAt: number;
  email?: string;
  displayName?: string;
}

export interface ActiveSession {
  id: string;
  device: string;
  platform: string;
  location: string;
  ipAddress: string;
  lastActive: number;
  isCurrent: boolean;
}

export interface ProfileUpdatePayload {
  displayName?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  photoURL?: string;
  phone?: string;
  theme?: AppTheme;
  language?: string;
  timezone?: string;
  dateFormat?: DateFormat;
  currency?: string;
  metricUnits?: boolean;
  visibility?: AccountVisibility;
  allowProfileDiscovery?: boolean;
  showActivityStatus?: boolean;
  notifications?: Partial<NotificationPreferences>;
}
