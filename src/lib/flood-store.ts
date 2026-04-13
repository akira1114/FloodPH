import { create } from 'zustand';

// Types
export interface SensorReading {
  id: string;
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
  timestamp: Date;
}

export interface AlertData {
  id: string;
  type: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL' | 'EMERGENCY';
  title: string;
  message: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED' | 'DISMISSED';
  barangayName: string;
  waterLevel: number;
  timestamp: Date;
}

export interface HistoricalData {
  timestamp: Date;
  waterLevel: number;
  rainfall: number;
}

interface FloodStore {
  // State
  sensorReadings: SensorReading[];
  alerts: AlertData[];
  historicalData: HistoricalData[];
  selectedSensor: string | null;
  selectedBarangay: string | null;
  isLoading: boolean;
  lastUpdate: Date | null;
  
  // Actions
  setSensorReadings: (readings: SensorReading[]) => void;
  updateSensorReading: (reading: SensorReading) => void;
  setAlerts: (alerts: AlertData[]) => void;
  addAlert: (alert: AlertData) => void;
  acknowledgeAlert: (alertId: string) => void;
  setHistoricalData: (data: HistoricalData[]) => void;
  setSelectedSensor: (sensorId: string | null) => void;
  setSelectedBarangay: (barangayId: string | null) => void;
  setLoading: (loading: boolean) => void;
  setLastUpdate: (date: Date) => void;
}

export const useFloodStore = create<FloodStore>((set) => ({
  // Initial State
  sensorReadings: [],
  alerts: [],
  historicalData: [],
  selectedSensor: null,
  selectedBarangay: null,
  isLoading: true,
  lastUpdate: null,
  
  // Actions
  setSensorReadings: (readings) => set({ sensorReadings: readings }),
  
  updateSensorReading: (reading) => set((state) => ({
    sensorReadings: state.sensorReadings.map((r) =>
      r.sensorId === reading.sensorId ? reading : r
    ),
  })),
  
  setAlerts: (alerts) => set({ alerts }),
  
  addAlert: (alert) => set((state) => ({
    alerts: [alert, ...state.alerts],
  })),
  
  acknowledgeAlert: (alertId) => set((state) => ({
    alerts: state.alerts.map((a) =>
      a.id === alertId ? { ...a, status: 'ACKNOWLEDGED' as const } : a
    ),
  })),
  
  setHistoricalData: (data) => set({ historicalData: data }),
  
  setSelectedSensor: (sensorId) => set({ selectedSensor: sensorId }),
  
  setSelectedBarangay: (barangayId) => set({ selectedBarangay: barangayId }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setLastUpdate: (date) => set({ lastUpdate: date }),
}));

// Dashboard Stats
export interface DashboardStats {
  totalSensors: number;
  activeSensors: number;
  activeAlerts: number;
  criticalAreas: number;
  normalAreas: number;
  warningAreas: number;
  averageWaterLevel: number;
  currentRainfall: number;
}

export const useDashboardStats = () => {
  const { sensorReadings, alerts } = useFloodStore();
  
  const stats: DashboardStats = {
    totalSensors: sensorReadings.length,
    activeSensors: sensorReadings.filter(s => s.signalStrength > 50).length,
    activeAlerts: alerts.filter(a => a.status === 'ACTIVE').length,
    criticalAreas: sensorReadings.filter(s => s.status === 'CRITICAL').length,
    normalAreas: sensorReadings.filter(s => s.status === 'NORMAL').length,
    warningAreas: sensorReadings.filter(s => s.status === 'WARNING' || s.status === 'ELEVATED').length,
    averageWaterLevel: sensorReadings.length > 0 
      ? sensorReadings.reduce((sum, s) => sum + s.waterLevel, 0) / sensorReadings.length 
      : 0,
    currentRainfall: sensorReadings.length > 0
      ? Math.max(...sensorReadings.map(s => s.rainfall))
      : 0,
  };
  
  return stats;
};
