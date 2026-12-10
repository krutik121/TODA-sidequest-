import { apiRequest } from '@/services/apiClient';

export interface HealthData {
  status: string;
  environment: string;
  timestamp: string;
}

export const healthService = {
  getHealth: () => apiRequest<HealthData>('/health'),
};
