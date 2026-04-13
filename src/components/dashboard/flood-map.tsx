'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Droplets, X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { SensorReading } from '@/lib/flood-store';
import { BACOOR_BARANGAYS, getWaterLevelColor } from '@/lib/flood-utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface FloodMapProps {
  sensors: SensorReading[];
}

// Dynamic import for Leaflet components to avoid SSR issues
import dynamic from 'next/dynamic';

const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then(mod => mod.Popup),
  { ssr: false }
);
const useMap = dynamic(
  () => import('react-leaflet').then(mod => mod.useMap),
  { ssr: false }
);

// Bacoor City center coordinates
const BACOOR_CENTER: [number, number] = [14.46, 120.97];
const DEFAULT_ZOOM = 13;

function MapControls({ onZoomIn, onZoomOut, onFullscreen }: { 
  onZoomIn: () => void; 
  onZoomOut: () => void;
  onFullscreen: () => void;
}) {
  return (
    <div className="absolute top-2 right-2 z-[1000] flex flex-col gap-1">
      <Button
        variant="secondary"
        size="icon"
        className="h-8 w-8 bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 shadow-md"
        onClick={onZoomIn}
      >
        <ZoomIn className="w-4 h-4" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="h-8 w-8 bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 shadow-md"
        onClick={onZoomOut}
      >
        <ZoomOut className="w-4 h-4" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="h-8 w-8 bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 shadow-md"
        onClick={onFullscreen}
      >
        <Maximize2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

function MapContent({ sensors, onSensorSelect }: { 
  sensors: (SensorReading & { latitude: number; longitude: number })[];
  onSensorSelect: (sensor: SensorReading) => void;
}) {
  const [L, setL] = useState<typeof import('leaflet') | null>(null);
  const map = useState(null);

  useEffect(() => {
    import('leaflet').then(leaflet => {
      setL(leaflet.default);
    });
  }, []);

  if (!L) return null;

  // Create custom icon for each sensor
  const createIcon = (status: string) => {
    const color = getWaterLevelColor(status);
    const size = status === 'CRITICAL' ? 20 : status === 'WARNING' ? 18 : 16;
    
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border: 2px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          ${status === 'CRITICAL' || status === 'WARNING' ? 'animation: pulse 1.5s infinite;' : ''}
        "></div>
        <style>
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 ${color}80; }
            70% { box-shadow: 0 0 0 10px ${color}00; }
            100% { box-shadow: 0 0 0 0 ${color}00; }
          }
        </style>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  };

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {sensors.map((sensor) => (
        <Marker
          key={sensor.sensorId}
          position={[sensor.latitude, sensor.longitude]}
          icon={createIcon(sensor.status)}
          eventHandlers={{
            click: () => onSensorSelect(sensor),
          }}
        >
          <Popup>
            <div className="p-1 min-w-[150px]">
              <h4 className="font-semibold text-sm">{sensor.barangayName}</h4>
              <p className="text-xs text-gray-500">{sensor.sensorId}</p>
              <div className="flex items-center gap-2 mt-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">{sensor.waterLevel} cm</span>
              </div>
              <Badge 
                variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'default'}
                className="mt-2 text-xs"
              >
                {sensor.status}
              </Badge>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export function FloodMap({ sensors }: FloodMapProps) {
  const [selectedSensor, setSelectedSensor] = useState<SensorReading | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
  const [L, setL] = useState<typeof import('leaflet') | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    import('leaflet').then(leaflet => {
      setL(leaflet.default);
    });
  }, []);

  // Group sensors by location
  const sensorAreas = sensors.reduce((acc, sensor) => {
    const barangay = BACOOR_BARANGAYS.find(b => b.name === sensor.barangayName);
    if (barangay) {
      acc.push({
        ...sensor,
        latitude: barangay.latitude,
        longitude: barangay.longitude,
      });
    }
    return acc;
  }, [] as (SensorReading & { latitude: number; longitude: number })[]);

  const criticalCount = sensors.filter(s => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter(s => s.status === 'WARNING').length;
  const elevatedCount = sensors.filter(s => s.status === 'ELEVATED').length;
  const normalCount = sensors.filter(s => s.status === 'NORMAL').length;

  const handleZoomIn = () => {
    if (mapInstance) {
      mapInstance.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstance) {
      mapInstance.zoomOut();
    }
  };

  const handleFullscreen = () => {
    setIsFullscreen(true);
  };

  if (!mounted || !L) {
    return (
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          <div className="text-center p-2 sm:p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
            <div className="text-base sm:text-xl font-bold text-red-600 dark:text-red-400">{criticalCount}</div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">Critical</div>
          </div>
          <div className="text-center p-2 sm:p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
            <div className="text-base sm:text-xl font-bold text-orange-600 dark:text-orange-400">{warningCount}</div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">Warning</div>
          </div>
          <div className="text-center p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
            <div className="text-base sm:text-xl font-bold text-yellow-600 dark:text-yellow-400">{elevatedCount}</div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">Elevated</div>
          </div>
          <div className="text-center p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <div className="text-base sm:text-xl font-bold text-green-600 dark:text-green-400">{normalCount}</div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">Normal</div>
          </div>
        </div>
        <div className="w-full h-[320px] rounded-lg border bg-gray-100 dark:bg-gray-800 animate-pulse flex items-center justify-center">
          <p className="text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
        <div className="text-center p-2 sm:p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
          <div className="text-base sm:text-xl font-bold text-red-600 dark:text-red-400">
            {criticalCount}
          </div>
          <div className="text-[10px] sm:text-xs text-muted-foreground">Critical</div>
        </div>
        <div className="text-center p-2 sm:p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
          <div className="text-base sm:text-xl font-bold text-orange-600 dark:text-orange-400">
            {warningCount}
          </div>
          <div className="text-[10px] sm:text-xs text-muted-foreground">Warning</div>
        </div>
        <div className="text-center p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
          <div className="text-base sm:text-xl font-bold text-yellow-600 dark:text-yellow-400">
            {elevatedCount}
          </div>
          <div className="text-[10px] sm:text-xs text-muted-foreground">Elevated</div>
        </div>
        <div className="text-center p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
          <div className="text-base sm:text-xl font-bold text-green-600 dark:text-green-400">
            {normalCount}
          </div>
          <div className="text-[10px] sm:text-xs text-muted-foreground">Normal</div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full rounded-lg border overflow-hidden" style={{ height: '320px' }}>
        {/* Legend */}
        <div className="absolute top-2 left-2 z-[1000]">
          <Card className="bg-white/90 dark:bg-gray-900/90 backdrop-blur text-[10px] sm:text-xs shadow-md">
            <CardContent className="p-1.5 sm:p-2">
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 sm:gap-y-1">
                {[
                  { label: 'Normal', color: '#22c55e' },
                  { label: 'Elevated', color: '#eab308' },
                  { label: 'Warning', color: '#f97316' },
                  { label: 'Critical', color: '#ef4444' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Controls */}
        <MapControls 
          onZoomIn={handleZoomIn} 
          onZoomOut={handleZoomOut} 
          onFullscreen={handleFullscreen}
        />

        {/* Leaflet Map */}
        <MapContainer
          center={BACOOR_CENTER}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%', zIndex: 1 }}
          scrollWheelZoom={true}
          whenReady={(e: { target: L.Map }) => setMapInstance(e.target)}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {sensorAreas.map((sensor) => {
            const color = getWaterLevelColor(sensor.status);
            const size = sensor.status === 'CRITICAL' ? 20 : sensor.status === 'WARNING' ? 18 : 16;
            
            const icon = L.divIcon({
              className: 'custom-marker',
              html: `
                <div style="
                  width: ${size}px;
                  height: ${size}px;
                  background: ${color};
                  border: 2px solid white;
                  border-radius: 50%;
                  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                  ${sensor.status === 'CRITICAL' || sensor.status === 'WARNING' ? 'animation: pulse 1.5s infinite;' : ''}
                "></div>
                <style>
                  @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 ${color}80; }
                    70% { box-shadow: 0 0 0 10px ${color}00; }
                    100% { box-shadow: 0 0 0 0 ${color}00; }
                  }
                </style>
              `,
              iconSize: [size, size],
              iconAnchor: [size / 2, size / 2],
            });

            return (
              <Marker
                key={sensor.sensorId}
                position={[sensor.latitude, sensor.longitude]}
                icon={icon}
                eventHandlers={{
                  click: () => setSelectedSensor(sensor),
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[150px]">
                    <h4 className="font-semibold text-sm">{sensor.barangayName}</h4>
                    <p className="text-xs text-gray-500">{sensor.sensorId}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium">{sensor.waterLevel} cm</span>
                    </div>
                    <Badge 
                      variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'default'}
                      className="mt-2 text-xs"
                    >
                      {sensor.status}
                    </Badge>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Selected Sensor Info Panel */}
        {selectedSensor && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-2 right-2 left-2 sm:left-auto sm:w-56 z-[1000]"
          >
            <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur shadow-lg">
              <CardContent className="p-2.5 sm:p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-xs sm:text-sm truncate">{selectedSensor.barangayName}</h4>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">{selectedSensor.sensorId}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={
                      selectedSensor.status === 'CRITICAL' ? 'destructive' :
                      selectedSensor.status === 'WARNING' ? 'warning' : 'default'
                    } className="text-[10px]">
                      {selectedSensor.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      onClick={() => setSelectedSensor(null)}
                    >
                      <X className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <Droplets className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-500" />
                    <span className="text-xs sm:text-sm font-medium">{selectedSensor.waterLevel} cm</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500" />
                    <span className="text-[10px] sm:text-xs text-muted-foreground truncate max-w-[80px]">
                      {selectedSensor.barangayName}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Location List for Mobile */}
      <div className="sm:hidden">
        <p className="text-xs font-medium mb-2">Sensor Locations:</p>
        <div className="flex flex-wrap gap-1">
          {sensorAreas.slice(0, 10).map((sensor) => (
            <Button
              key={sensor.sensorId}
              variant="outline"
              size="sm"
              className="h-7 text-[10px] px-2"
              onClick={() => setSelectedSensor(sensor)}
            >
              <span
                className="w-2 h-2 rounded-full mr-1"
                style={{ backgroundColor: getWaterLevelColor(sensor.status) }}
              />
              {sensor.barangayName.split(' ')[0]}
            </Button>
          ))}
        </div>
      </div>

      {/* Fullscreen Dialog */}
      <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] h-[90vh] p-0">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle>Bacoor City Flood Monitoring Map</DialogTitle>
          </DialogHeader>
          <div className="flex-1 h-full p-4 pt-2">
            <div className="relative w-full h-full rounded-lg border overflow-hidden">
              <MapContainer
                center={BACOOR_CENTER}
                zoom={DEFAULT_ZOOM}
                style={{ height: '100%', width: '100%', zIndex: 1 }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {sensorAreas.map((sensor) => {
                  const color = getWaterLevelColor(sensor.status);
                  const size = sensor.status === 'CRITICAL' ? 20 : sensor.status === 'WARNING' ? 18 : 16;
                  
                  const icon = L.divIcon({
                    className: 'custom-marker',
                    html: `
                      <div style="
                        width: ${size}px;
                        height: ${size}px;
                        background: ${color};
                        border: 2px solid white;
                        border-radius: 50%;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                      "></div>
                    `,
                    iconSize: [size, size],
                    iconAnchor: [size / 2, size / 2],
                  });

                  return (
                    <Marker
                      key={sensor.sensorId}
                      position={[sensor.latitude, sensor.longitude]}
                      icon={icon}
                    >
                      <Popup>
                        <div className="p-1 min-w-[150px]">
                          <h4 className="font-semibold text-sm">{sensor.barangayName}</h4>
                          <p className="text-xs text-gray-500">{sensor.sensorId}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-medium">{sensor.waterLevel} cm</span>
                          </div>
                          <Badge 
                            variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'default'}
                            className="mt-2 text-xs"
                          >
                            {sensor.status}
                          </Badge>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
              </MapContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
