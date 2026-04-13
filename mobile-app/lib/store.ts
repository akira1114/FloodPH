import { create } from 'zustand';
import { createJSONStorage } from 'zustand/middleware';

// API Base URL - Change this to your server IP address
const API_BASE_URL = 'http://YOUR_SERVER_IP:3000/api';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: string;
  status: string;
  barangayId?: string;
}

interface Sensor {
  sensorId: string;
  sensorName: string;
  barangayName: string;
  waterLevel: number;
  status: 'NORMAL' | 'ELEVATED' | 'WARNING' | 'CRITICAL';
  rainfall: number;
  temperature: number;
  humidity: number;
  batteryLevel: number;
  signalStrength: number;
  timestamp: string;
}

interface Alert {
  id: string;
  type: string;
  severity: 'WARNING' | 'EMERGENCY' | 'CRITICAL';
  title: string;
  message: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';
  barangayName: string;
  waterLevel: number;
  timestamp: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
}

interface FloodState {
  sensors: Sensor[];
  alerts: Alert[];
  isLoading: boolean;
  lastUpdate: Date | null;
  
  setSensors: (sensors: Sensor[]) => void;
  setAlerts: (alerts: Alert[]) => void;
  setLoading: (loading: boolean) => void;
  fetchData: (token: string | null) => Promise<void>;
  getStats: () => {
    avgWaterLevel: number;
    avgRainfall: number;
    criticalCount: number;
    warningCount: number;
    activeAlerts: number;
  };
}

// Mock data for demo (when server is not available)
const mockSensors: Sensor[] = [
  { sensorId: 'SENSOR-001', sensorName: 'Bacoor Central', barangayName: 'Bacoor', waterLevel: 45, status: 'NORMAL', rainfall: 5.2, temperature: 28, humidity: 75, batteryLevel: 95, signalStrength: 98, timestamp: new Date().toISOString() },
  { sensorId: 'SENSOR-002', sensorName: 'Zapote Station', barangayName: 'Zapote', waterLevel: 78, status: 'WARNING', rainfall: 15.5, temperature: 27, humidity: 80, batteryLevel: 88, signalStrength: 92, timestamp: new Date().toISOString() },
  { sensorId: 'SENSOR-003', sensorName: 'Molino Check', barangayName: 'Molino', waterLevel: 120, status: 'CRITICAL', rainfall: 35.8, temperature: 26, humidity: 85, batteryLevel: 75, signalStrength: 85, timestamp: new Date().toISOString() },
  { sensorId: 'SENSOR-004', sensorName: 'Dasmariñas Gate', barangayName: 'Dasmariñas', waterLevel: 55, status: 'ELEVATED', rainfall: 8.3, temperature: 28, humidity: 72, batteryLevel: 92, signalStrength: 95, timestamp: new Date().toISOString() },
  { sensorId: 'SENSOR-005', sensorName: 'Talaba Station', barangayName: 'Talaba', waterLevel: 35, status: 'NORMAL', rainfall: 3.1, temperature: 29, humidity: 70, batteryLevel: 98, signalStrength: 99, timestamp: new Date().toISOString() },
];

const mockAlerts: Alert[] = [
  { id: '1', type: 'WATER_LEVEL', severity: 'EMERGENCY', title: 'Critical: Water Level Alert', message: 'Water level in Molino has reached 120cm. Immediate attention required.', status: 'ACTIVE', barangayName: 'Molino', waterLevel: 120, timestamp: new Date().toISOString() },
  { id: '2', type: 'WATER_LEVEL', severity: 'WARNING', title: 'Warning: Water Level Alert', message: 'Water level in Zapote has reached 78cm. Please stay alert.', status: 'ACTIVE', barangayName: 'Zapote', waterLevel: 78, timestamp: new Date().toISOString() },
];

// Auth Store
export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setToken: (token) => set({ token }),
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));

// Flood Data Store
export const useFloodStore = create<FloodState>()((set, get) => ({
  sensors: mockSensors,
  alerts: mockAlerts,
  isLoading: false,
  lastUpdate: null,

  setSensors: (sensors) => set({ sensors }),
  setAlerts: (alerts) => set({ alerts }),
  setLoading: (isLoading) => set({ isLoading }),

  fetchData: async (token) => {
    set({ isLoading: true });
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}/sensors`, { headers });
      if (response.ok) {
        const data = await response.json();
        set({ sensors: data, lastUpdate: new Date() });
      } else {
        set({ sensors: mockSensors, alerts: mockAlerts, lastUpdate: new Date() });
      }
    } catch (error) {
      console.log('Using offline data');
      set({ sensors: mockSensors, alerts: mockAlerts, lastUpdate: new Date() });
    } finally {
      set({ isLoading: false });
    }
  },

  getStats: () => {
    const state = get();
    const sensors = state.sensors;
    const alerts = state.alerts;

    return {
      avgWaterLevel: sensors.length > 0 
        ? Math.round(sensors.reduce((sum, s) => sum + s.waterLevel, 0) / sensors.length)
        : 0,
      avgRainfall: sensors.length > 0 
        ? Math.round(sensors.reduce((sum, s) => sum + s.rainfall, 0) / sensors.length * 10) / 10
        : 0,
      criticalCount: sensors.filter(s => s.status === 'CRITICAL').length,
      warningCount: sensors.filter(s => s.status === 'WARNING').length,
      activeAlerts: alerts.filter(a => a.status === 'ACTIVE').length,
    };
  },
}));
