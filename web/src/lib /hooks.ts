import useSWR, { SWRConfiguration } from 'swr';
import { apiService } from './api';
import { Scholarship } from '../types';

// Generic fetcher wrapper
export function useAutoRefresh<T>(
  key: string | null | any[],
  fetcher: () => Promise<any>,
  config?: SWRConfiguration
) {
  return useSWR<T>(
    key,
    async () => {
      const res = await fetcher();
      if (!res.ok) {
        throw new Error(res.data?.error || res.data?.message || 'Failed to fetch data');
      }
      return res.data;
    },
    {
      refreshInterval: 30000, // Silent background auto-refresh every 30 seconds
      revalidateOnFocus: true,
      revalidateIfStale: true,
      keepPreviousData: true,
      ...config,
    }
  );
}

// Hook for scholarships with filters & silent background updates
export function useScholarships(params: string = '') {
  return useSWR<{ scholarships: Scholarship[]; raw: any }>(
    `scholarships-${params}`,
    async () => {
      const res = await apiService.getScholarships(params);
      if (!res.ok) {
        const error = new Error(res.data?.error || res.data?.message || 'Failed to load scholarships') as any;
        error.status = res.status;
        error.data = res.data;
        throw error;
      }
      const all = (res.data as any)?.results ? (res.data as any).results : (res.data as unknown as Scholarship[]);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const active = (Array.isArray(all) ? all : []).filter(s => !s.deadline || new Date(s.deadline) >= today);
      return {
        scholarships: active,
        raw: res.data,
      };
    },
    {
      refreshInterval: 30000, // Background poll every 30s silently
      revalidateOnFocus: true,
      keepPreviousData: true,
    }
  );
}

// Hook for dashboard data
export function useDashboardData(userId?: number | string) {
  return useSWR(
    userId ? `dashboard-${userId}` : null,
    async () => {
      const [scholarRes, leaderRes] = await Promise.all([
        apiService.getScholarships(),
        apiService.getLeaderboard ? apiService.getLeaderboard() : Promise.resolve({ ok: false, data: [] }),
      ]);

      let scholarships: Scholarship[] = [];
      let leaderboard: any[] = [];

      if (scholarRes.ok) {
        const data = (scholarRes.data as any)?.results ? (scholarRes.data as any).results : scholarRes.data;
        scholarships = Array.isArray(data) ? data.slice(0, 4) : [];
      }
      if (leaderRes.ok && Array.isArray(leaderRes.data)) {
        leaderboard = leaderRes.data.slice(0, 3);
      }

      return { scholarships, leaderboard };
    },
    {
      refreshInterval: 25000, // Check for new updates every 25s
      revalidateOnFocus: true,
      keepPreviousData: true,
    }
  );
}
