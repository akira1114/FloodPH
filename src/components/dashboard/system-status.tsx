'use client';

import { motion } from 'framer-motion';
import { Battery, Cloud, Database, Radio, Server, Wifi, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface SystemStatusProps {
  compact?: boolean;
}

export function SystemStatus({ compact = false }: SystemStatusProps) {
  const systems = [
    {
      name: 'Main Server',
      icon: Server,
      status: 'online',
      uptime: '99.9%',
      load: 45,
    },
    {
      name: 'Database',
      icon: Database,
      status: 'online',
      uptime: '99.8%',
      load: 32,
    },
    {
      name: 'API Gateway',
      icon: Wifi,
      status: 'online',
      uptime: '99.7%',
      load: 28,
    },
    {
      name: 'SMS Gateway',
      icon: Radio,
      status: 'online',
      uptime: '98.5%',
      load: 15,
    },
    {
      name: 'Cloud Backup',
      icon: Cloud,
      status: 'syncing',
      uptime: '100%',
      load: 12,
    },
    {
      name: 'UPS System',
      icon: Battery,
      status: 'online',
      uptime: '100%',
      load: 85,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'text-green-500';
      case 'syncing':
        return 'text-blue-500';
      case 'warning':
        return 'text-yellow-500';
      case 'offline':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <Badge variant="default" className="bg-green-500">Online</Badge>;
      case 'syncing':
        return <Badge variant="secondary">Syncing</Badge>;
      case 'warning':
        return <Badge variant="warning">Warning</Badge>;
      case 'offline':
        return <Badge variant="destructive">Offline</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-500" />
          System Status
        </CardTitle>
      </CardHeader>
      <CardContent className={compact ? 'p-3 pt-0' : 'p-4 pt-0'}>
        <div className="space-y-3">
          {systems.map((system, index) => (
            <motion.div
              key={system.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
            >
              <div className="flex items-center gap-2">
                <system.icon className={`w-4 h-4 ${getStatusColor(system.status)}`} />
                <div>
                  <span className="text-sm font-medium">{system.name}</span>
                  {!compact && (
                    <div className="text-xs text-muted-foreground">
                      Uptime: {system.uptime}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!compact && (
                  <div className="w-16">
                    <Progress value={system.load} className="h-1.5" />
                  </div>
                )}
                {getStatusBadge(system.status)}
              </div>
            </motion.div>
          ))}
        </div>
        
        {!compact && (
          <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                All systems operational
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Last system check: Just now
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
