'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Bell, CheckCircle, Clock, MapPin, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertData } from '@/lib/flood-store';
import { formatRelativeTime } from '@/lib/flood-utils';

interface AlertsPanelProps {
  alerts: AlertData[];
  compact?: boolean;
  onAcknowledge?: (alertId: string) => void;
}

export function AlertsPanel({ alerts, compact = false, onAcknowledge }: AlertsPanelProps) {
  const getSeverityStyles = (severity: AlertData['severity']) => {
    switch (severity) {
      case 'EMERGENCY':
        return {
          bg: 'bg-red-50 dark:bg-red-950/50',
          border: 'border-red-500',
          icon: 'text-red-500',
          badge: 'destructive' as const,
        };
      case 'CRITICAL':
        return {
          bg: 'bg-orange-50 dark:bg-orange-950/50',
          border: 'border-orange-500',
          icon: 'text-orange-500',
          badge: 'warning' as const,
        };
      case 'WARNING':
        return {
          bg: 'bg-yellow-50 dark:bg-yellow-950/50',
          border: 'border-yellow-500',
          icon: 'text-yellow-500',
          badge: 'secondary' as const,
        };
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/50',
          border: 'border-blue-500',
          icon: 'text-blue-500',
          badge: 'default' as const,
        };
    }
  };

  const getStatusBadge = (status: AlertData['status']) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge variant="destructive" className="text-xs">Active</Badge>;
      case 'ACKNOWLEDGED':
        return <Badge variant="secondary" className="text-xs">Acknowledged</Badge>;
      case 'RESOLVED':
        return <Badge variant="outline" className="text-xs">Resolved</Badge>;
      default:
        return null;
    }
  };

  if (alerts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mb-3" />
        <h4 className="font-medium text-green-600 dark:text-green-400">All Clear</h4>
        <p className="text-sm text-muted-foreground">No active flood alerts</p>
      </div>
    );
  }

  return (
    <ScrollArea className={compact ? 'h-[250px]' : 'h-[500px]'}>
      <div className="space-y-3 pr-4">
        <AnimatePresence>
          {alerts.map((alert, index) => {
            const styles = getSeverityStyles(alert.severity);
            
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
                className={`relative p-4 rounded-lg border-l-4 ${styles.bg} ${styles.border}`}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-5 h-5 mt-0.5 ${styles.icon}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate">{alert.title}</h4>
                      {getStatusBadge(alert.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {alert.barangayName}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(alert.timestamp)}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Level:</span>
                        {alert.waterLevel} cm
                      </div>
                    </div>
                    
                    {!compact && alert.status === 'ACTIVE' && onAcknowledge && (
                      <div className="flex gap-2 mt-3">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => onAcknowledge(alert.id)}
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Acknowledge
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Bell className="w-3 h-3 mr-1" />
                          Notify
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ScrollArea>
  );
}
