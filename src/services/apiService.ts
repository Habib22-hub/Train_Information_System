import { Locomotive, PassengerCoach, GoodsWagon, TrainType, AppStats, ActivityLog, AdminUser } from '../types/railway';

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('railpedia_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  // --- AUTH ---
  async login(email: string, password: string): Promise<{ success: boolean; token: string; user: AdminUser }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Login failed' }));
      throw new Error(err.error || 'Login failed');
    }
    return res.json();
  },

  async logout(): Promise<void> {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    }).catch(() => {});
  },

  async getCurrentUser(): Promise<AdminUser | null> {
    const token = localStorage.getItem('railpedia_token');
    if (!token) return null;
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.user;
    } catch {
      return null;
    }
  },

  // --- STATS & SEARCH ---
  async getStats(): Promise<AppStats> {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error('Failed to fetch statistics');
    return res.json();
  },

  async search(query: string): Promise<{
    engines: Locomotive[];
    coaches: PassengerCoach[];
    wagons: GoodsWagon[];
    trainTypes: TrainType[];
  }> {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Search failed');
    return res.json();
  },

  async getActivityLogs(): Promise<ActivityLog[]> {
    const res = await fetch(`${API_BASE}/activity-logs`);
    if (!res.ok) throw new Error('Failed to fetch activity logs');
    return res.json();
  },

  // --- LOCOMOTIVES ---
  async getEngines(params?: {
    category?: string;
    search?: string;
    manufacturer?: string;
    tractionType?: string;
    minSpeed?: number;
    maxSpeed?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<{ total: number; data: Locomotive[] }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    const res = await fetch(`${API_BASE}/engines?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch locomotives');
    return res.json();
  },

  async getEngineById(id: string): Promise<Locomotive> {
    const res = await fetch(`${API_BASE}/engines/${id}`);
    if (!res.ok) throw new Error('Locomotive not found');
    return res.json();
  },

  async createEngine(data: Omit<Locomotive, 'id' | 'createdAt' | 'updatedAt'>): Promise<Locomotive> {
    const res = await fetch(`${API_BASE}/engines`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Create failed' }));
      throw new Error(err.error || 'Failed to create locomotive');
    }
    return res.json();
  },

  async updateEngine(id: string, data: Partial<Locomotive>): Promise<Locomotive> {
    const res = await fetch(`${API_BASE}/engines/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Update failed' }));
      throw new Error(err.error || 'Failed to update locomotive');
    }
    return res.json();
  },

  async deleteEngine(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/engines/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete locomotive');
  },

  // --- COACHES ---
  async getCoaches(params?: {
    category?: string;
    family?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<{ total: number; data: PassengerCoach[] }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    const res = await fetch(`${API_BASE}/coaches?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch coaches');
    return res.json();
  },

  async getCoachById(id: string): Promise<PassengerCoach> {
    const res = await fetch(`${API_BASE}/coaches/${id}`);
    if (!res.ok) throw new Error('Coach not found');
    return res.json();
  },

  async createCoach(data: Omit<PassengerCoach, 'id' | 'createdAt' | 'updatedAt'>): Promise<PassengerCoach> {
    const res = await fetch(`${API_BASE}/coaches`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Create failed' }));
      throw new Error(err.error || 'Failed to create coach');
    }
    return res.json();
  },

  async updateCoach(id: string, data: Partial<PassengerCoach>): Promise<PassengerCoach> {
    const res = await fetch(`${API_BASE}/coaches/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Update failed' }));
      throw new Error(err.error || 'Failed to update coach');
    }
    return res.json();
  },

  async deleteCoach(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/coaches/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete coach');
  },

  // --- WAGONS ---
  async getWagons(params?: {
    category?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<{ total: number; data: GoodsWagon[] }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    const res = await fetch(`${API_BASE}/wagons?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch wagons');
    return res.json();
  },

  async getWagonById(id: string): Promise<GoodsWagon> {
    const res = await fetch(`${API_BASE}/wagons/${id}`);
    if (!res.ok) throw new Error('Wagon not found');
    return res.json();
  },

  async createWagon(data: Omit<GoodsWagon, 'id' | 'createdAt' | 'updatedAt'>): Promise<GoodsWagon> {
    const res = await fetch(`${API_BASE}/wagons`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Create failed' }));
      throw new Error(err.error || 'Failed to create wagon');
    }
    return res.json();
  },

  async updateWagon(id: string, data: Partial<GoodsWagon>): Promise<GoodsWagon> {
    const res = await fetch(`${API_BASE}/wagons/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Update failed' }));
      throw new Error(err.error || 'Failed to update wagon');
    }
    return res.json();
  },

  async deleteWagon(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/wagons/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete wagon');
  },

  // --- TRAIN TYPES ---
  async getTrainTypes(): Promise<{ total: number; data: TrainType[] }> {
    const res = await fetch(`${API_BASE}/train-types`);
    if (!res.ok) throw new Error('Failed to fetch train types');
    return res.json();
  },

  async getTrainTypeById(id: string): Promise<TrainType> {
    const res = await fetch(`${API_BASE}/train-types/${id}`);
    if (!res.ok) throw new Error('Train type not found');
    return res.json();
  },

  async createTrainType(data: Omit<TrainType, 'id' | 'createdAt' | 'updatedAt'>): Promise<TrainType> {
    const res = await fetch(`${API_BASE}/train-types`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Create failed' }));
      throw new Error(err.error || 'Failed to create train type');
    }
    return res.json();
  },

  async updateTrainType(id: string, data: Partial<TrainType>): Promise<TrainType> {
    const res = await fetch(`${API_BASE}/train-types/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Update failed' }));
      throw new Error(err.error || 'Failed to update train type');
    }
    return res.json();
  },

  async deleteTrainType(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/train-types/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete train type');
  },

  // --- ADMIN RESET ---
  async resetDatabase(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/admin/reset-db`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to reset database');
    return res.json();
  },
};
