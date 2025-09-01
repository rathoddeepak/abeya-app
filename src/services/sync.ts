import NetInfo from '@react-native-community/netinfo';
import { StorageService } from './storage';
import { Activity, Producer, Parcel } from '../types';

export const SyncService = {
  isOnline: async (): Promise<boolean> => {
    const state = await NetInfo.fetch();
    return state.isConnected ?? false;
  },

  syncProducers: async (): Promise<void> => {
    const isOnline = await SyncService.isOnline();
    if (!isOnline) {
      throw new Error('No internet connection');
    }

    try {
      // TODO: Implement actual API sync
      const localProducers = StorageService.getProducers();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update last sync date
      StorageService.setLastSyncDate(new Date());
    } catch (error) {
      throw new Error('Sync failed');
    }
  },

  syncActivities: async (): Promise<void> => {
    const isOnline = await SyncService.isOnline();
    if (!isOnline) {
      throw new Error('No internet connection');
    }

    try {
      const activities = StorageService.getActivities();
      const unsyncedActivities = activities.filter((a: Activity) => !a.isSynced);
      
      if (unsyncedActivities.length === 0) return;
      
      // TODO: Send to API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mark as synced
      const updatedActivities = activities.map((a: Activity) => ({
        ...a,
        isSynced: true,
      }));
      
      StorageService.setActivities(updatedActivities);
      StorageService.setLastSyncDate(new Date());
    } catch (error) {
      throw new Error('Activity sync failed');
    }
  },

  getUnsyncedCount: (): number => {
    const activities = StorageService.getActivities();
    return activities.filter((a: Activity) => !a.isSynced).length;
  },

  syncAll: async (): Promise<void> => {
    await Promise.all([
      SyncService.syncProducers(),
      SyncService.syncActivities(),
    ]);
  },
};