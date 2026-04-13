'use client';

import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Bell, 
  CheckCircle, 
  Droplets, 
  Radio, 
  Settings, 
  Wifi,
  AlertCircle,
  Info,
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { SensorReading, AlertData } from '@/lib/flood-store';
import { formatRelativeTime } from '@/lib/flood-utils';

interface RecentActivityProps {
  sensors: SensorReading[];
  alerts: AlertData[];
  limit?: number;
}

interface ActivityItem {
  id: string;
  type: 'alert' | 'sensor' | 'system' | 'notification';
  icon: typeof AlertTriangle;
  iconColor: string;
  title: string;
  description: string;
  timestamp: Date;
  badge?: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
  };
}

export function RecentActivity({ sensors, alerts, limit = 20 }: RecentActivityProps) {
  // Generate activity items from sensors and alerts
  const activities: ActivityItem[] = [
    // Add alerts as activities
    ...alerts.slice(0, 5).map((alert, i) => ({
      id: `alert-${i}`,
      type: 'alert' as const,
      icon: AlertTriangle,
      iconColor: alert.severity === 'EMERGENCY' ? 'text-red-500' : 
                 alert.severity === 'CRITICAL' ? 'text-orange-500' : 'text-yellow-500',
      title: `${alert.severity} Alert: ${alert.barangayName}`,
      description: `Water level at ${alert.waterLevel}cm`,
      timestamp: alert.timestamp,
      badge: {
        text: alert.status,
        variant: alert.status === 'ACTIVE' ? 'destructive' as const : 'secondary' as const,
      },
    })),
    
    // Add sensor activities
    ...sensors
      .filter(s => s.status === 'CRITICAL' || s.status === 'WARNING')
      .slice(0, 5)
      .map((sensor, i) => ({
        id: `sensor-${i}`,
        type: 'sensor' as const,
        icon: Droplets,
        iconColor: sensor.status === 'CRITICAL' ? 'text-red-500' : 'text-orange-500',
        title: `High Water Level: ${sensor.barangayName}`,
        description: `Current level: ${sensor.waterLevel}cm`,
        timestamp: sensor.timestamp,
        badge: {
          text: sensor.status,
          variant: sensor.status === 'CRITICAL' ? 'destructive' as const : 'secondary' as const,
        },
      })),
    
    // Add system activities (simulated)
    {
      id: 'sys-1',
      type: 'system' as const,
      icon: Radio,
      iconColor: 'text-green-500',
      title: 'Sensor Network Sync',
      description: `${sensors.length} sensors synchronized`,
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: 'sys-2',
      type: 'system' as const,
      icon: Wifi,
      iconColor: 'text-blue-500',
      title: 'Connection Established',
      description: 'Backup server connected',
      timestamp: new Date(Date.now() - 120000),
    },
    {
      id: 'sys-3',
      type: 'notification' as const,
      icon: Bell,
      iconColor: 'text-purple-500',
      title: 'SMS Alert Sent',
      description: '15 recipients notified',
      timestamp: new Date(Date.now() - 180000),
    },
    {
      id: 'sys-4',
      type: 'system' as const,
      icon: Settings,
      iconColor: 'text-gray-500',
      title: 'System Configuration Updated',
      description: 'Threshold values adjusted',
      timestamp: new Date(Date.now() - 300000),
    },
    {
      id: 'sys-5',
      type: 'system' as const,
      icon: CheckCircle,
      iconColor: 'text-green-500',
      title: 'Daily Backup Completed',
      description: 'Data archived successfully',
      timestamp: new Date(Date.now() - 3600000),
    },
  ];

  // Sort by timestamp and limit
  const sortedActivities = activities
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, limit);

  const getTypeStyles = (type: ActivityItem['type']) => {
    switch (type) {
      case 'alert':
        return 'bg-red-50 dark:bg-red-950/30';
      case 'sensor':
        return 'bg-blue-50 dark:bg-blue-950/30';
      case 'notification':
        return 'bg-purple-50 dark:bg-purple-950/30';
      default:
        return 'bg-muted/50';
    }
  };

  return (
    <ScrollArea className="h-[400px] pr-4">
      <div className="space-y-2">
        {sortedActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.02 }}
            className={`flex items-start gap-3 p-3 rounded-lg ${getTypeStyles(activity.type)}`}
          >
            <div className={`mt-0.5 ${activity.iconColor}`}>
              <activity.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium truncate">{activity.title}</span>
                {activity.badge && (
                  <Badge variant={activity.badge.variant} className="text-xs shrink-0">
                    {activity.badge.text}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {formatRelativeTime(activity.timestamp)}
            </span>
          </motion.div>
        ))}
      </div>
    </ScrollArea>
  );
}
