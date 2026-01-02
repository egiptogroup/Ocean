
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  GLOBE = 'GLOBE',
  LIDAR = 'LIDAR',
  LAYERS = 'LAYERS',
  LOGS = 'LOGS',
  ALERTS = 'ALERTS',
  ANALYTICS = 'ANALYTICS',
  PLANNING = 'PLANNING',
  FORECAST = 'FORECAST',
  PROFILING = 'PROFILING',
  BIOGEOCHEMISTRY = 'BIOGEOCHEMISTRY'
}

export interface OceanParameters {
  chlorophyll: number;
  nitrate: number;
  phosphate: number;
  silicate: number;
  dissolvedOxygen: number;
  dissolvedIron: number;
  primaryProduction: number;
  phytoplankton: number;
  zooplankton: number;
  ph: number;
  spco2: number; // Surface partial pressure of carbon dioxide
}

export interface SensorData {
  id: string;
  name: string;
  type: 'PM25' | 'CO2' | 'NO2' | 'O3' | 'CH4' | 'CHL' | 'PH';
  value: number;
  unit: string;
  status: 'optimal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  location: [number, number];
}

export interface Mission {
  id: string;
  title: string;
  status: 'active' | 'scheduled' | 'completed';
  region: string;
  priority: 'low' | 'medium' | 'high';
  progress: number;
}

export interface AtmosphericLayer {
  name: string;
  altitudeRange: [number, number];
  primaryGases: string[];
  temperature: string;
  description: string;
}
