export interface Producer {
  id: string;
  name: string;
  phoneNumber: string;
  certifications: Certification[];
  parcels: Parcel[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Certification {
  id: string;
  type: CertificationType;
  validUntil: Date;
  isActive: boolean;
}

export enum CertificationType {
  ORDINAIRE = 'Ordinaire',
  FAIRTRADE = 'Fairtrade',
  ORGANIC = 'Bio',
  RAINFOREST = 'Rainforest Alliance',
}

export interface Parcel {
  id: string;
  producerId: string;
  coordinates: Coordinate[];
  area: number;
  unit: 'hectares' | 'acres';
  mappedDate: Date;
  mappedBy: string;
}

export interface Coordinate {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: Date;
}

export interface Agent {
  id: string;
  name: string;
  phoneNumber: string;
  role: string;
  language: 'FR' | 'EN';
}

export interface Activity {
  id: string;
  type: ActivityType;
  producerId?: string;
  parcelId?: string;
  description: string;
  timestamp: Date;
  agentId: string;
  isSynced: boolean;
}

export enum ActivityType {
  PRODUCER_CREATED = 'producer_created',
  PRODUCER_UPDATED = 'producer_updated',
  PARCEL_MAPPED = 'parcel_mapped',
  CERTIFICATION_ADDED = 'certification_added',
  CERTIFICATION_UPDATED = 'certification_updated',
}

export interface LoginCredentials {
  phoneNumber: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  agent: Agent | null;
  token: string | null;
}

export interface SyncStatus {
  lastSyncDate: Date | null;
  pendingCount: number;
  isSyncing: boolean;
  error: string | null;
}