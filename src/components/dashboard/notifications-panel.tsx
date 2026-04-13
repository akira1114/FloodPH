'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCircle, AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { AlertData } from '@/lib/flood-store';
import { formatRelativeTime } from '@/lib/flood-utils';

interface NotificationsPanelProps {
  alerts: AlertData[];
  unreadCount?: number;
}

export function NotificationsPanel({ alerts, unreadCount = 0 }: NotificationsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  const activeAlerts = alerts.filter(a => !dismissedAlerts.includes(a.id));
  const displayCount = unreadCount || activeAlerts.filter(a => a.status === 'ACTIVE').length;

  const getSeverityIcon = (severity: AlertData['severity']) => {
    switch (severity) {
      case 'EMERGENCY':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'CRITICAL':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'WARNING':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const getSeverityStyles = (severity: AlertData['severity']) => {
    switch (severity) {
      case 'EMERGENCY':
        return 'bg-red-50 dark:bg-red-950/30 border-l-red-500';
      case 'CRITICAL':
        return 'bg-orange-50 dark:bg-orange-950/30 border-l-orange-500';
      case 'WARNING':
        return 'bg-yellow-50 dark:bg-yellow-950/30 border-l-yellow-500';
      default:
        return 'bg-blue-50 dark:bg-blue-950/30 border-l-blue-500';
    }
  };

  const dismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  const dismissAll = () => {
    setDismissedAlerts(activeAlerts.map(a => a.id));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="relative h-8 w-8 sm:h-9 sm:w-9 cursor-pointer">
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          {displayCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-red-500 text-[10px] sm:text-xs text-white animate-pulse">
              {displayCount > 9 ? '9+' : displayCount}
            </span>
          )}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-md max-h-[85vh] p-0">
        <DialogHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 text-base">
              <Bell className="w-5 h-5" />
              Notifications
              {displayCount > 0 && (
                <Badge variant="destructive" className="ml-1">
                  {displayCount} new
                </Badge>
              )}
            </DialogTitle>
            {activeAlerts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={dismissAll}
                className="text-xs h-7"
              >
                Clear all
              </Button>
            )}
          </div>
        </DialogHeader>
        
        <Separator />
        
        <ScrollArea className="h-[400px]">
          <AnimatePresence>
            {activeAlerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mb-3" />
                <h4 className="font-medium text-sm">All caught up!</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  No new notifications
                </p>
              </div>
            ) : (
              <div className="p-2 space-y-2">
                {activeAlerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.03 }}
                    className={`relative p-3 rounded-lg border-l-4 ${getSeverityStyles(alert.severity)}`}
                  >
                    <div className="flex items-start gap-2.5">
                      {getSeverityIcon(alert.severity)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-medium text-sm leading-tight">
                            {alert.title}
                          </h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-5 w-5 shrink-0 mt-0.5"
                            onClick={() => dismissAlert(alert.id)}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                          <span>{alert.barangayName}</span>
                          <span>•</span>
                          <span>{formatRelativeTime(alert.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </ScrollArea>
        
        <Separator />
        <div className="p-3">
          <Button 
            variant="outline" 
            className="w-full text-xs h-8"
            onClick={() => setIsOpen(false)}
          >
            View All Alerts
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
