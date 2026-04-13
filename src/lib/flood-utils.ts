// Flood Monitoring System - Types and Constants

// Water Level Status
export type WaterLevelStatus = 'NORMAL' | 'ELEVATED' | 'WARNING' | 'CRITICAL';

// Sensor Types
export type SensorType = 'ULTRASONIC' | 'FLOAT' | 'RAINFALL' | 'COMBINED';

// Sensor Status
export type SensorStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'OFFLINE';

// Alert Severity
export type AlertSeverity = 'INFO' | 'WARNING' | 'CRITICAL' | 'EMERGENCY';

// Alert Status
export type AlertStatus = 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED' | 'DISMISSED';

// Risk Levels
export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

// Notification Types
export type NotificationType = 'SMS' | 'PUSH' | 'EMAIL' | 'SIREN';

// Water Level Thresholds (in cm)
export const WATER_LEVEL_THRESHOLDS = {
  NORMAL: { min: 0, max: 30, color: '#22c55e', label: 'Normal' },
  ELEVATED: { min: 30, max: 50, color: '#eab308', label: 'Elevated' },
  WARNING: { min: 50, max: 80, color: '#f97316', label: 'Warning' },
  CRITICAL: { min: 80, max: 150, color: '#ef4444', label: 'Critical' },
} as const;

// Rainfall Intensity Levels (mm/h)
export const RAINFALL_THRESHOLDS = {
  LIGHT: { min: 0, max: 2.5, color: '#86efac', label: 'Light Rain' },
  MODERATE: { min: 2.5, max: 10, color: '#fcd34d', label: 'Moderate Rain' },
  HEAVY: { min: 10, max: 20, color: '#fb923c', label: 'Heavy Rain' },
  INTENSE: { min: 20, max: 40, color: '#f87171', label: 'Intense Rain' },
  TORRENTIAL: { min: 40, max: 100, color: '#dc2626', label: 'Torrential' },
} as const;

// Get water level status based on level in cm
export function getWaterLevelStatus(level: number): WaterLevelStatus {
  if (level < 30) return 'NORMAL';
  if (level < 50) return 'ELEVATED';
  if (level < 80) return 'WARNING';
  return 'CRITICAL';
}

// Get water level color
export function getWaterLevelColor(status: WaterLevelStatus): string {
  return WATER_LEVEL_THRESHOLDS[status]?.color || '#6b7280';
}

// Get rainfall intensity category
export function getRainfallIntensity(intensity: number): string {
  if (intensity < 2.5) return 'LIGHT';
  if (intensity < 10) return 'MODERATE';
  if (intensity < 20) return 'HEAVY';
  if (intensity < 40) return 'INTENSE';
  return 'TORRENTIAL';
}

// Format date for display
export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Format time only
export function formatTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleTimeString('en-PH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

// Format relative time
export function formatRelativeTime(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

// Barangays in Bacoor City (flood-prone areas)
export const BACOOR_BARANGAYS = [
  { id: '1', name: 'Alima', code: 'BRG-001', latitude: 14.4583, longitude: 120.9714, riskLevel: 'HIGH' },
  { id: '2', name: 'Aniban I', code: 'BRG-002', latitude: 14.4525, longitude: 120.9689, riskLevel: 'CRITICAL' },
  { id: '3', name: 'Aniban II', code: 'BRG-003', latitude: 14.4508, longitude: 120.9702, riskLevel: 'CRITICAL' },
  { id: '4', name: 'Aniban III', code: 'BRG-004', latitude: 14.4492, longitude: 120.9719, riskLevel: 'HIGH' },
  { id: '5', name: 'Bacoor Bay', code: 'BRG-005', latitude: 14.4450, longitude: 120.9750, riskLevel: 'CRITICAL' },
  { id: '6', name: 'Banalo', code: 'BRG-006', latitude: 14.4611, longitude: 120.9728, riskLevel: 'HIGH' },
  { id: '7', name: 'Bukal', code: 'BRG-007', latitude: 14.4639, longitude: 120.9742, riskLevel: 'MODERATE' },
  { id: '8', name: 'Cabuco', code: 'BRG-008', latitude: 14.4667, longitude: 120.9756, riskLevel: 'MODERATE' },
  { id: '9', name: 'C Queens Row', code: 'BRG-009', latitude: 14.4694, longitude: 120.9769, riskLevel: 'LOW' },
  { id: '10', name: 'Dulong Bayan', code: 'BRG-010', latitude: 14.4722, longitude: 120.9783, riskLevel: 'MODERATE' },
  { id: '11', name: 'Habayan', code: 'BRG-011', latitude: 14.4750, longitude: 120.9797, riskLevel: 'LOW' },
  { id: '12', name: 'Hilandayan', code: 'BRG-012', latitude: 14.4778, longitude: 120.9811, riskLevel: 'MODERATE' },
  { id: '13', name: 'Ligas I', code: 'BRG-013', latitude: 14.4806, longitude: 120.9825, riskLevel: 'HIGH' },
  { id: '14', name: 'Ligas II', code: 'BRG-014', latitude: 14.4833, longitude: 120.9839, riskLevel: 'HIGH' },
  { id: '15', name: 'Ligas III', code: 'BRG-015', latitude: 14.4861, longitude: 120.9853, riskLevel: 'CRITICAL' },
  { id: '16', name: 'Mabolo I', code: 'BRG-016', latitude: 14.4889, longitude: 120.9867, riskLevel: 'MODERATE' },
  { id: '17', name: 'Mabolo II', code: 'BRG-017', latitude: 14.4917, longitude: 120.9881, riskLevel: 'HIGH' },
  { id: '18', name: 'Mabolo III', code: 'BRG-018', latitude: 14.4944, longitude: 120.9894, riskLevel: 'HIGH' },
  { id: '19', name: 'Mandalay', code: 'BRG-019', latitude: 14.4972, longitude: 120.9908, riskLevel: 'MODERATE' },
  { id: '20', name: 'Mambog I', code: 'BRG-020', latitude: 14.5000, longitude: 120.9922, riskLevel: 'LOW' },
  { id: '21', name: 'Mambog II', code: 'BRG-021', latitude: 14.5028, longitude: 120.9936, riskLevel: 'MODERATE' },
  { id: '22', name: 'Mambog III', code: 'BRG-022', latitude: 14.5056, longitude: 120.9950, riskLevel: 'HIGH' },
  { id: '23', name: 'Mambog IV', code: 'BRG-023', latitude: 14.5083, longitude: 120.9964, riskLevel: 'HIGH' },
  { id: '24', name: 'Mambog V', code: 'BRG-024', latitude: 14.5111, longitude: 120.9978, riskLevel: 'CRITICAL' },
  { id: '25', name: 'Molino I', code: 'BRG-025', latitude: 14.4394, longitude: 120.9647, riskLevel: 'HIGH' },
  { id: '26', name: 'Molino II', code: 'BRG-026', latitude: 14.4367, longitude: 120.9633, riskLevel: 'CRITICAL' },
  { id: '27', name: 'Molino III', code: 'BRG-027', latitude: 14.4339, longitude: 120.9619, riskLevel: 'CRITICAL' },
  { id: '28', name: 'Molino IV', code: 'BRG-028', latitude: 14.4311, longitude: 120.9606, riskLevel: 'HIGH' },
  { id: '29', name: 'Molino V', code: 'BRG-029', latitude: 14.4283, longitude: 120.9592, riskLevel: 'HIGH' },
  { id: '30', name: 'Molino VI', code: 'BRG-030', latitude: 14.4256, longitude: 120.9578, riskLevel: 'MODERATE' },
  { id: '31', name: 'Molino VII', code: 'BRG-031', latitude: 14.4228, longitude: 120.9564, riskLevel: 'MODERATE' },
  { id: '32', name: 'Niog', code: 'BRG-032', latitude: 14.4200, longitude: 120.9550, riskLevel: 'HIGH' },
  { id: '33', name: 'Panapaan I', code: 'BRG-033', latitude: 14.4172, longitude: 120.9536, riskLevel: 'HIGH' },
  { id: '34', name: 'Panapaan II', code: 'BRG-034', latitude: 14.4144, longitude: 120.9522, riskLevel: 'CRITICAL' },
  { id: '35', name: 'Panapaan III', code: 'BRG-035', latitude: 14.4117, longitude: 120.9508, riskLevel: 'CRITICAL' },
  { id: '36', name: 'Panapaan IV', code: 'BRG-036', latitude: 14.4089, longitude: 120.9494, riskLevel: 'HIGH' },
  { id: '37', name: 'Panapaan V', code: 'BRG-037', latitude: 14.4061, longitude: 120.9481, riskLevel: 'MODERATE' },
  { id: '38', name: 'Panapaan VI', code: 'BRG-038', latitude: 14.4033, longitude: 120.9467, riskLevel: 'MODERATE' },
  { id: '39', name: 'Panapaan VII', code: 'BRG-039', latitude: 14.4006, longitude: 120.9453, riskLevel: 'HIGH' },
  { id: '40', name: 'Panapaan VIII', code: 'BRG-040', latitude: 14.3978, longitude: 120.9439, riskLevel: 'HIGH' },
  { id: '41', name: 'Poblacion I', code: 'BRG-041', latitude: 14.4600, longitude: 120.9700, riskLevel: 'LOW' },
  { id: '42', name: 'Poblacion II', code: 'BRG-042', latitude: 14.4617, longitude: 120.9717, riskLevel: 'MODERATE' },
  { id: '43', name: 'Poblacion III', code: 'BRG-043', latitude: 14.4633, longitude: 120.9733, riskLevel: 'MODERATE' },
  { id: '44', name: 'Poblacion IV', code: 'BRG-044', latitude: 14.4650, longitude: 120.9750, riskLevel: 'LOW' },
  { id: '45', name: 'Poblacion V', code: 'BRG-045', latitude: 14.4667, longitude: 120.9767, riskLevel: 'MODERATE' },
  { id: '46', name: 'Poblacion VI', code: 'BRG-046', latitude: 14.4683, longitude: 120.9783, riskLevel: 'MODERATE' },
  { id: '47', name: 'Queens Row Central', code: 'BRG-047', latitude: 14.4700, longitude: 120.9800, riskLevel: 'LOW' },
  { id: '48', name: 'Queens Row East', code: 'BRG-048', latitude: 14.4717, longitude: 120.9817, riskLevel: 'LOW' },
  { id: '49', name: 'Queens Row West', code: 'BRG-049', latitude: 14.4733, longitude: 120.9833, riskLevel: 'MODERATE' },
  { id: '50', name: 'Salinas I', code: 'BRG-050', latitude: 14.4750, longitude: 120.9850, riskLevel: 'HIGH' },
  { id: '51', name: 'Salinas II', code: 'BRG-051', latitude: 14.4767, longitude: 120.9867, riskLevel: 'CRITICAL' },
  { id: '52', name: 'Salinas III', code: 'BRG-052', latitude: 14.4783, longitude: 120.9883, riskLevel: 'CRITICAL' },
  { id: '53', name: 'Salinas IV', code: 'BRG-053', latitude: 14.4800, longitude: 120.9900, riskLevel: 'HIGH' },
  { id: '54', name: 'Sineguelasan', code: 'BRG-054', latitude: 14.4817, longitude: 120.9917, riskLevel: 'HIGH' },
  { id: '55', name: 'Tabing Dagat', code: 'BRG-055', latitude: 14.4433, longitude: 120.9733, riskLevel: 'CRITICAL' },
  { id: '56', name: 'Talisay', code: 'BRG-056', latitude: 14.4417, longitude: 120.9717, riskLevel: 'HIGH' },
  { id: '57', name: 'Zapote I', code: 'BRG-057', latitude: 14.4400, longitude: 120.9700, riskLevel: 'CRITICAL' },
  { id: '58', name: 'Zapote II', code: 'BRG-058', latitude: 14.4383, longitude: 120.9683, riskLevel: 'CRITICAL' },
  { id: '59', name: 'Zapote III', code: 'BRG-059', latitude: 14.4367, longitude: 120.9667, riskLevel: 'HIGH' },
  { id: '60', name: 'Zapote IV', code: 'BRG-060', latitude: 14.4350, longitude: 120.9650, riskLevel: 'HIGH' },
  { id: '61', name: 'Zapote V', code: 'BRG-061', latitude: 14.4333, longitude: 120.9633, riskLevel: 'CRITICAL' },
];

// Sensor configuration
export interface SensorConfig {
  id: string;
  deviceId: string;
  name: string;
  type: SensorType;
  barangayId: string;
  barangayName: string;
  latitude: number;
  longitude: number;
  status: SensorStatus;
  batteryLevel: number;
  signalStrength: number;
  lastReading?: {
    waterLevel: number;
    rainfall: number;
    timestamp: Date;
  };
}
