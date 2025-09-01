import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({
  id: 'abeya-storage',
  encryptionKey: 'abeya-secure-key-2024',
});

export const StorageService = {
  // Auth
  setAuthToken: (token: string) => storage.set('auth_token', token),
  getAuthToken: () => storage.getString('auth_token'),
  removeAuthToken: () => storage.delete('auth_token'),

  // Agent
  setAgent: (agent: any) => storage.set('agent', JSON.stringify(agent)),
  getAgent: () => {
    const agentStr = storage.getString('agent');
    return agentStr ? JSON.parse(agentStr) : null;
  },
  removeAgent: () => storage.delete('agent'),

  // Producers
  setProducers: (producers: any[]) => storage.set('producers', JSON.stringify(producers)),
  getProducers: () => {
    const producersStr = storage.getString('producers');
    return producersStr ? JSON.parse(producersStr) : [];
  },

  // Activities
  setActivities: (activities: any[]) => storage.set('activities', JSON.stringify(activities)),
  getActivities: () => {
    const activitiesStr = storage.getString('activities');
    return activitiesStr ? JSON.parse(activitiesStr) : [];
  },

  // Sync
  setLastSyncDate: (date: Date) => storage.set('last_sync', date.toISOString()),
  getLastSyncDate: () => {
    const dateStr = storage.getString('last_sync');
    return dateStr ? new Date(dateStr) : null;
  },

  // Language
  setLanguage: (lang: 'FR' | 'EN') => storage.set('language', lang),
  getLanguage: () => storage.getString('language') || 'FR',

  // Clear all
  clearAll: () => storage.clearAll(),
};