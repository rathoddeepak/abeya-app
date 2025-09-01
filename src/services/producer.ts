import { StorageService } from './storage';
import { Producer, Certification, CertificationType, Activity, ActivityType } from '../types';

export const ProducerService = {
  getAllProducers: (): Producer[] => {
    const producers = StorageService.getProducers();
    return producers.map((p: any) => ({
      ...p,
      createdAt: new Date(p.createdAt),
      updatedAt: new Date(p.updatedAt),
      certifications: p.certifications.map((c: any) => ({
        ...c,
        validUntil: new Date(c.validUntil),
      })),
      parcels: p.parcels.map((parcel: any) => ({
        ...parcel,
        mappedDate: new Date(parcel.mappedDate),
        coordinates: parcel.coordinates.map((coord: any) => ({
          ...coord,
          timestamp: new Date(coord.timestamp),
        })),
      })),
    }));
  },

  getProducerById: (id: string): Producer | null => {
    const producers = ProducerService.getAllProducers();
    return producers.find(p => p.id === id) || null;
  },

  searchProducers: (query: string): Producer[] => {
    const producers = ProducerService.getAllProducers();
    const lowerQuery = query.toLowerCase();
    
    return producers.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.id.toLowerCase().includes(lowerQuery) ||
      p.phoneNumber.includes(query)
    );
  },

  filterByCertification: (type: CertificationType): Producer[] => {
    const producers = ProducerService.getAllProducers();
    return producers.filter(p => 
      p.certifications.some(c => c.type === type && c.isActive)
    );
  },

  createProducer: (producer: Omit<Producer, 'id' | 'createdAt' | 'updatedAt'>): Producer => {
    const newProducer: Producer = {
      ...producer,
      id: 'PROD-' + Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const producers = StorageService.getProducers();
    producers.push(newProducer);
    StorageService.setProducers(producers);

    // Log activity
    ProducerService.logActivity({
      type: ActivityType.PRODUCER_CREATED,
      producerId: newProducer.id,
      description: `Nouveau producteur créé: ${newProducer.name}`,
    });

    return newProducer;
  },

  updateProducer: (id: string, updates: Partial<Producer>): Producer | null => {
    const producers = StorageService.getProducers();
    const index = producers.findIndex((p: Producer) => p.id === id);
    
    if (index === -1) return null;

    const updatedProducer = {
      ...producers[index],
      ...updates,
      updatedAt: new Date(),
    };

    producers[index] = updatedProducer;
    StorageService.setProducers(producers);

    // Log activity
    ProducerService.logActivity({
      type: ActivityType.PRODUCER_UPDATED,
      producerId: id,
      description: `Producteur mis à jour: ${updatedProducer.name}`,
    });

    return updatedProducer;
  },

  logActivity: (activity: Omit<Activity, 'id' | 'timestamp' | 'agentId' | 'isSynced'>) => {
    const agent = StorageService.getAgent();
    const newActivity: Activity = {
      ...activity,
      id: 'ACT-' + Date.now(),
      timestamp: new Date(),
      agentId: agent?.id || 'unknown',
      isSynced: false,
    };

    const activities = StorageService.getActivities();
    activities.push(newActivity);
    StorageService.setActivities(activities);
  },

  // Mock data for development
  generateMockProducers: (): void => {
    const mockProducers: Producer[] = [
      {
        id: 'PROD-001',
        name: 'Jean Baptiste Kouame',
        phoneNumber: '+225 0701234567',
        certifications: [
          {
            id: 'CERT-001',
            type: CertificationType.FAIRTRADE,
            validUntil: new Date('2025-12-31'),
            isActive: true,
          },
          {
            id: 'CERT-002',
            type: CertificationType.ORGANIC,
            validUntil: new Date('2025-06-30'),
            isActive: true,
          },
        ],
        parcels: [],
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        id: 'PROD-002',
        name: 'Marie Claire Adjoua',
        phoneNumber: '+225 0502345678',
        certifications: [
          {
            id: 'CERT-003',
            type: CertificationType.RAINFOREST,
            validUntil: new Date('2025-09-30'),
            isActive: true,
          },
        ],
        parcels: [],
        createdAt: new Date('2024-02-10'),
        updatedAt: new Date('2024-02-10'),
      },
      {
        id: 'PROD-003',
        name: 'Paul Yao',
        phoneNumber: '+225 0103456789',
        certifications: [
          {
            id: 'CERT-004',
            type: CertificationType.ORDINAIRE,
            validUntil: new Date('2025-12-31'),
            isActive: true,
          },
        ],
        parcels: [],
        createdAt: new Date('2024-03-05'),
        updatedAt: new Date('2024-03-05'),
      },
    ];

    StorageService.setProducers(mockProducers);
  },
};