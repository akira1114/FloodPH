'use client';

import { motion } from 'framer-motion';
import { Battery, CloudRain, Droplets, Thermometer, Wifi } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SensorReading } from '@/lib/flood-store';
import { getWaterLevelColor, formatRelativeTime } from '@/lib/flood-utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState } from 'react';

interface SensorCardProps {
  sensor: SensorReading;
}

export function SensorCard({ sensor }: SensorCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const statusColor = getWaterLevelColor(sensor.status);
  
  const getBadgeVariant = (status: SensorReading['status']) => {
    switch (status) {
      case 'CRITICAL':
        return 'destructive';
      case 'WARNING':
        return 'warning' as const;
      case 'ELEVATED':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => setShowDetails(true)}
        className="cursor-pointer"
      >
        <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-md ${
          sensor.status === 'CRITICAL' ? 'border-red-500 bg-red-50/50 dark:bg-red-950/20' :
          sensor.status === 'WARNING' ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-950/20' : ''
        }`}>
          {/* Status indicator bar */}
          <div 
            className="absolute top-0 left-0 right-0 h-0.5 sm:h-1"
            style={{ backgroundColor: statusColor }}
          />
          
          <CardContent className="p-2.5 sm:p-4">
            <div className="flex items-start justify-between mb-2 sm:mb-3">
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-xs sm:text-sm truncate">{sensor.barangayName}</h4>
                <p className="text-[10px] sm:text-xs text-muted-foreground">{sensor.sensorId}</p>
              </div>
              <Badge variant={getBadgeVariant(sensor.status)} className="text-[10px] sm:text-xs ml-1.5 shrink-0">
                {sensor.status}
              </Badge>
            </div>
            
            {/* Water Level */}
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div 
                className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full shrink-0"
                style={{ backgroundColor: `${statusColor}20` }}
              >
                <Droplets className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: statusColor }} />
              </div>
              <div className="min-w-0">
                <div className="text-lg sm:text-2xl font-bold" style={{ color: statusColor }}>
                  {sensor.waterLevel.toFixed(0)} cm
                </div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">Water Level</div>
              </div>
            </div>
            
            {/* Sensor Readings Grid */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
              <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded bg-muted/50">
                <CloudRain className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-500 shrink-0" />
                <span className="truncate">{sensor.rainfall.toFixed(1)} mm/h</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded bg-muted/50">
                <Thermometer className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500 shrink-0" />
                <span className="truncate">{sensor.temperature.toFixed(1)}°C</span>
              </div>
            </div>
            
            {/* Battery & Signal */}
            <div className="flex items-center justify-between mt-2 sm:mt-3 pt-1.5 sm:pt-2 border-t border-dashed">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1">
                  <Battery className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                    sensor.batteryLevel > 50 ? 'text-green-500' : 
                    sensor.batteryLevel > 20 ? 'text-yellow-500' : 'text-red-500'
                  }`} />
                  <span className="text-[10px] sm:text-xs text-muted-foreground">{sensor.batteryLevel}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wifi className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                    sensor.signalStrength > 70 ? 'text-green-500' : 
                    sensor.signalStrength > 40 ? 'text-yellow-500' : 'text-red-500'
                  }`} />
                  <span className="text-[10px] sm:text-xs text-muted-foreground">{sensor.signalStrength}%</span>
                </div>
              </div>
              <span className="text-[10px] sm:text-xs text-muted-foreground">
                {formatRelativeTime(sensor.timestamp)}
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sensor Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5" style={{ color: statusColor }} />
              {sensor.barangayName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Status */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant={getBadgeVariant(sensor.status)}>{sensor.status}</Badge>
            </div>
            
            {/* Water Level */}
            <div className="p-4 rounded-lg bg-muted">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: statusColor }}>
                  {sensor.waterLevel.toFixed(1)} cm
                </div>
                <div className="text-sm text-muted-foreground">Current Water Level</div>
              </div>
            </div>
            
            {/* Readings Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted text-center">
                <CloudRain className="w-5 h-5 mx-auto text-cyan-500 mb-1" />
                <div className="font-semibold">{sensor.rainfall.toFixed(1)} mm/h</div>
                <div className="text-xs text-muted-foreground">Rainfall</div>
              </div>
              <div className="p-3 rounded-lg bg-muted text-center">
                <Thermometer className="w-5 h-5 mx-auto text-orange-500 mb-1" />
                <div className="font-semibold">{sensor.temperature.toFixed(1)}°C</div>
                <div className="text-xs text-muted-foreground">Temperature</div>
              </div>
              <div className="p-3 rounded-lg bg-muted text-center">
                <Battery className="w-5 h-5 mx-auto text-green-500 mb-1" />
                <div className="font-semibold">{sensor.batteryLevel}%</div>
                <div className="text-xs text-muted-foreground">Battery</div>
              </div>
              <div className="p-3 rounded-lg bg-muted text-center">
                <Wifi className="w-5 h-5 mx-auto text-blue-500 mb-1" />
                <div className="font-semibold">{sensor.signalStrength}%</div>
                <div className="text-xs text-muted-foreground">Signal</div>
              </div>
            </div>
            
            {/* Sensor Info */}
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between py-1 border-b">
                <span>Sensor ID</span>
                <span className="font-medium">{sensor.sensorId}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Last Update</span>
                <span className="font-medium">{formatRelativeTime(sensor.timestamp)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Humidity</span>
                <span className="font-medium">{sensor.humidity.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
