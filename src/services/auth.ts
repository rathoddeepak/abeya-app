import { StorageService } from './storage';
import { Agent, LoginCredentials } from '../types';

const API_URL = 'https://api.abeya.com'; // Replace with actual API URL

export const AuthService = {
  login: async (credentials: LoginCredentials): Promise<{ token: string; agent: Agent }> => {
    try {
      // TODO: Replace with actual API call
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock response
      const mockAgent: Agent = {
        id: '123',
        name: 'Jean Dupont',
        phoneNumber: credentials.phoneNumber,
        role: 'Field Agent',
        language: 'FR',
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Store auth data
      StorageService.setAuthToken(mockToken);
      StorageService.setAgent(mockAgent);
      
      return { token: mockToken, agent: mockAgent };
    } catch (error) {
      throw new Error('Login failed');
    }
  },

  logout: async (): Promise<void> => {
    StorageService.removeAuthToken();
    StorageService.removeAgent();
    StorageService.clearAll();
  },

  validateToken: async (): Promise<boolean> => {
    const token = StorageService.getAuthToken();
    if (!token) return false;
    
    // TODO: Validate token with API
    return true;
  },

  getCurrentUser: (): Agent | null => {
    return StorageService.getAgent();
  },
};