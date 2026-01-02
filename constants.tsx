
import React from 'react';
import { 
  Activity, 
  Globe, 
  Wind, 
  Layers, 
  ClipboardList, 
  Bell, 
  BarChart3, 
  Map, 
  CloudSun, 
  BarChart,
  Waves
} from 'lucide-react';
import { AppView, AtmosphericLayer, Mission, SensorData, OceanParameters } from './types';

export const NAV_ITEMS = [
  { id: AppView.DASHBOARD, label: 'Control', icon: <Activity size={20} /> },
  { id: AppView.BIOGEOCHEMISTRY, label: 'Ocean Bio', icon: <Waves size={20} /> },
  { id: AppView.GLOBE, label: '3D Globe', icon: <Globe size={20} /> },
  { id: AppView.LIDAR, label: 'LIDAR Scan', icon: <Wind size={20} /> },
  { id: AppView.LAYERS, label: 'Atmo Layers', icon: <Layers size={20} /> },
  { id: AppView.LOGS, label: 'Station Logs', icon: <ClipboardList size={20} /> },
  { id: AppView.ANALYTICS, label: 'Analytics', icon: <BarChart3 size={20} /> },
  { id: AppView.FORECAST, label: 'Forecast', icon: <CloudSun size={20} /> },
];

export const MOCK_OCEAN_STATS: OceanParameters = {
  chlorophyll: 0.15,
  nitrate: 4.2,
  phosphate: 0.35,
  silicate: 2.1,
  dissolvedOxygen: 210.5,
  dissolvedIron: 0.05,
  primaryProduction: 12.8,
  phytoplankton: 0.85,
  zooplankton: 0.42,
  ph: 8.12,
  spco2: 405.2
};

export const MOCK_SENSORS: SensorData[] = [
  { id: 'S-101', name: 'Alpha-Station Cairo', type: 'PM25', value: 42.5, unit: 'µg/m³', status: 'optimal', trend: 'down', location: [30.0444, 31.2357] },
  { id: 'S-102', name: 'Ocean-Buoy North Med', type: 'CHL', value: 0.18, unit: 'mg/m³', status: 'optimal', trend: 'up', location: [33.5, 29.8] },
  { id: 'S-103', name: 'Gamma-Sat Orbital', type: 'CO2', value: 418.1, unit: 'ppm', status: 'critical', trend: 'up', location: [30.1221, 31.4011] },
  { id: 'S-104', name: 'Deep-Probe Atlantic', type: 'PH', value: 8.08, unit: 'pH', status: 'warning', trend: 'down', location: [25.0, -45.0] },
];

export const MOCK_MISSIONS: Mission[] = [
  { id: 'M-1', title: 'Urban Smog Vertical Scan', status: 'active', region: 'Cairo Metropolitan', priority: 'high', progress: 65 },
  { id: 'M-4', title: 'Global Ocean Bio-Forecast (10-Day)', status: 'active', region: 'Global NetCDF Grid', priority: 'high', progress: 92 },
  { id: 'M-3', title: 'Desert Dust Migration Tracking', status: 'active', region: 'Western Sahara', priority: 'low', progress: 32 },
];

export const ATMO_LAYERS: AtmosphericLayer[] = [
  { name: 'Troposphere', altitudeRange: [0, 12], primaryGases: ['N2', 'O2', 'H2O'], temperature: '15°C to -55°C', description: 'Weather occurs here, contains 80% of mass.' },
  { name: 'Stratosphere', altitudeRange: [12, 50], primaryGases: ['O3', 'N2'], temperature: '-55°C to -3°C', description: 'Ozone layer location, very stable.' },
  { name: 'Mesosphere', altitudeRange: [50, 85], primaryGases: ['O2', 'N2'], temperature: '-3°C to -90°C', description: 'Meteors burn up in this layer.' },
  { name: 'Thermosphere', altitudeRange: [85, 600], primaryGases: ['O', 'He'], temperature: '-90°C to 1500°C', description: 'Auroras occur here, ISS orbits here.' },
  { name: 'Exosphere', altitudeRange: [600, 10000], primaryGases: ['H', 'He'], temperature: 'Varies', description: 'Outer limit of the atmosphere.' },
];
