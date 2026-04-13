'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Bell,
  ChevronRight,
  Clock,
  CloudRain,
  Droplets,
  MapPin,
  Phone,
  RefreshCw,
  Shield,
  Volume2,
  Wifi,
  Battery,
  Activity,
  Menu,
  X,
  User,
  Settings,
  LogOut,
  Home,
  Map,
  AlertCircle,
  Info,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SensorReading } from '@/lib/flood-store';
import { BACOOR_BARANGAYS, getWaterLevelStatus, getWaterLevelColor } from '@/lib/flood-utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface MobileViewProps {
  sensors: SensorReading[];
  alerts: Array<{
    id: string;
    title: string;
    message: string;
    severity: string;
    status: string;
    barangayName: string;
    timestamp: Date;
  }>;
  onRefresh: () => void;
  isLoading: boolean;
}

export function MobileView({ sensors, alerts, onRefresh, isLoading }: MobileViewProps) {
  const [activeScreen, setActiveScreen] = useState<'home' | 'map' | 'alerts' | 'profile'>('home');
  const [showMenu, setShowMenu] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<typeof alerts[0] | null>(null);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);

  // Calculate stats
  const criticalCount = sensors.filter(s => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter(s => s.status === 'WARNING').length;
  const avgWaterLevel = sensors.length > 0 
    ? Math.round(sensors.reduce((sum, s) => sum + s.waterLevel, 0) / sensors.length)
    : 0;
  const avgRainfall = sensors.length > 0 
    ? Math.round(sensors.reduce((sum, s) => sum + s.rainfall, 0) / sensors.length * 10) / 10
    : 0;

  // Get nearby sensors (simulated - in real app would use GPS)
  const nearbySensors = sensors.slice(0, 5);

  // Get active alerts
  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');

  // Emergency contacts
  const emergencyContacts = [
    { name: 'DRRMO', number: '911', icon: Shield },
    { name: 'Fire Station', number: '(046) 417-1234', icon: AlertTriangle },
    { name: 'Police', number: '(046) 417-5678', icon: Shield },
    { name: 'Barangay Hall', number: '(046) 417-9012', icon: Phone },
  ];

  // Handle emergency call
  const handleEmergencyCall = (number: string) => {
    if (typeof window !== 'undefined') {
      window.open(`tel:${number}`, '_self');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background max-w-md mx-auto">
      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4" />
          <span className="text-xs font-medium">Bacoor Flood Watch</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className="w-3 h-3" />
          <Battery className="w-3 h-3" />
          <Clock className="w-3 h-3" />
        </div>
      </div>

      {/* Alert Banner */}
      {criticalCount > 0 && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="bg-red-500 text-white"
        >
          <button
            onClick={() => setShowEmergencyDialog(true)}
            className="w-full px-4 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
              <div className="text-left">
                <p className="text-sm font-bold">FLOOD WARNING!</p>
                <p className="text-xs">{criticalCount} critical areas detected</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full overflow-y-auto"
            >
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Current Status Card */}
                  <Card className="overflow-hidden">
                    <div className={`h-1 ${criticalCount > 0 ? 'bg-red-500' : warningCount > 0 ? 'bg-orange-500' : 'bg-green-500'}`} />
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Current Status</p>
                          <p className={`text-lg font-bold ${criticalCount > 0 ? 'text-red-500' : warningCount > 0 ? 'text-orange-500' : 'text-green-500'}`}>
                            {criticalCount > 0 ? 'DANGER' : warningCount > 0 ? 'CAUTION' : 'SAFE'}
                          </p>
                        </div>
                        <div className="w-16 h-16 relative">
                          <div className={`w-full h-full rounded-full flex items-center justify-center ${
                            criticalCount > 0 ? 'bg-red-100' : warningCount > 0 ? 'bg-orange-100' : 'bg-green-100'
                          }`}>
                            <Droplets className={`w-8 h-8 ${
                              criticalCount > 0 ? 'text-red-500' : warningCount > 0 ? 'text-orange-500' : 'text-green-500'
                            }`} />
                          </div>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                          <div className="flex items-center gap-2 mb-1">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            <span className="text-xs text-muted-foreground">Water Level</span>
                          </div>
                          <p className="text-xl font-bold">{avgWaterLevel} cm</p>
                        </div>
                        <div className="p-3 rounded-lg bg-cyan-50 dark:bg-cyan-900/30">
                          <div className="flex items-center gap-2 mb-1">
                            <CloudRain className="w-4 h-4 text-cyan-500" />
                            <span className="text-xs text-muted-foreground">Rainfall</span>
                          </div>
                          <p className="text-xl font-bold">{avgRainfall} mm/h</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="destructive"
                      className="h-20 flex-col gap-1"
                      onClick={() => setShowEmergencyDialog(true)}
                    >
                      <AlertTriangle className="w-6 h-6" />
                      <span className="text-xs">Emergency</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex-col gap-1"
                      onClick={onRefresh}
                      disabled={isLoading}
                    >
                      <RefreshCw className={`w-6 h-6 ${isLoading ? 'animate-spin' : ''}`} />
                      <span className="text-xs">Refresh</span>
                    </Button>
                  </div>

                  {/* Nearby Areas */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-sm">Nearby Areas</h3>
                        <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setActiveScreen('map')}>
                          View All
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {nearbySensors.map((sensor) => (
                          <div
                            key={sensor.sensorId}
                            className="flex items-center justify-between p-2 rounded-lg bg-muted"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: getWaterLevelColor(sensor.status) }}
                              />
                              <div>
                                <p className="text-sm font-medium">{sensor.barangayName}</p>
                                <p className="text-xs text-muted-foreground">{sensor.waterLevel} cm</p>
                              </div>
                            </div>
                            <Badge
                              variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'secondary'}
                              className="text-xs"
                            >
                              {sensor.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Alerts */}
                  {activeAlerts.length > 0 && (
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-sm">Recent Alerts</h3>
                          <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setActiveScreen('alerts')}>
                            See All
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {activeAlerts.slice(0, 3).map((alert) => (
                            <button
                              key={alert.id}
                              onClick={() => setSelectedAlert(alert)}
                              className="w-full flex items-center justify-between p-2 rounded-lg bg-red-50 dark:bg-red-900/30 text-left"
                            >
                              <div className="flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-red-500" />
                                <div>
                                  <p className="text-sm font-medium">{alert.barangayName}</p>
                                  <p className="text-xs text-muted-foreground line-clamp-1">{alert.message}</p>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Safety Tips */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm mb-3">Safety Tips</h3>
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <p>• Stay informed about weather updates</p>
                        <p>• Avoid walking through flood waters</p>
                        <p>• Move to higher ground if water rises</p>
                        <p>• Keep emergency contacts accessible</p>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="h-4" />
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {activeScreen === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full overflow-y-auto"
            >
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Map Header */}
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Area Status</h2>
                    <Badge variant="outline">{sensors.length} sensors</Badge>
                  </div>

                  {/* Status Legend */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: 'Normal', color: 'bg-green-500', count: sensors.filter(s => s.status === 'NORMAL').length },
                      { label: 'Elevated', color: 'bg-yellow-500', count: sensors.filter(s => s.status === 'ELEVATED').length },
                      { label: 'Warning', color: 'bg-orange-500', count: sensors.filter(s => s.status === 'WARNING').length },
                      { label: 'Critical', color: 'bg-red-500', count: sensors.filter(s => s.status === 'CRITICAL').length },
                    ].map((item) => (
                      <div key={item.label} className="text-center">
                        <div className={`w-6 h-6 ${item.color} rounded-full mx-auto mb-1`} />
                        <p className="text-xs font-bold">{item.count}</p>
                        <p className="text-[10px] text-muted-foreground">{item.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* All Areas List */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        {sensors.map((sensor) => (
                          <div
                            key={sensor.sensorId}
                            className="flex items-center justify-between p-3 rounded-lg bg-muted"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: `${getWaterLevelColor(sensor.status)}20` }}
                              >
                                <Droplets style={{ color: getWaterLevelColor(sensor.status) }} className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-medium text-sm">{sensor.barangayName}</p>
                                <p className="text-xs text-muted-foreground">{sensor.sensorId}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-sm">{sensor.waterLevel} cm</p>
                              <Badge
                                variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'secondary'}
                                className="text-[10px]"
                              >
                                {sensor.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <div className="h-4" />
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {activeScreen === 'alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full overflow-y-auto"
            >
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  <h2 className="text-lg font-bold">Alerts & Notifications</h2>

                  {/* Alert Stats */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-3 rounded-lg bg-red-100 dark:bg-red-900/30">
                      <p className="text-xl font-bold text-red-600">{activeAlerts.filter(a => a.severity === 'EMERGENCY').length}</p>
                      <p className="text-[10px] text-muted-foreground">Emergency</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                      <p className="text-xl font-bold text-orange-600">{activeAlerts.filter(a => a.severity === 'WARNING').length}</p>
                      <p className="text-[10px] text-muted-foreground">Warning</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <p className="text-xl font-bold text-blue-600">{alerts.filter(a => a.status === 'ACKNOWLEDGED').length}</p>
                      <p className="text-[10px] text-muted-foreground">Acknowledged</p>
                    </div>
                  </div>

                  {/* Alerts List */}
                  {activeAlerts.length > 0 ? (
                    <div className="space-y-3">
                      {activeAlerts.map((alert) => (
                        <Card
                          key={alert.id}
                          className={`cursor-pointer ${alert.severity === 'EMERGENCY' ? 'border-red-500' : 'border-orange-500'}`}
                          onClick={() => setSelectedAlert(alert)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-full ${alert.severity === 'EMERGENCY' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-orange-100 dark:bg-orange-900/30'}`}>
                                <AlertTriangle className={`w-5 h-5 ${alert.severity === 'EMERGENCY' ? 'text-red-500' : 'text-orange-500'}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="font-semibold text-sm">{alert.barangayName}</p>
                                  <Badge variant={alert.severity === 'EMERGENCY' ? 'destructive' : 'warning'} className="text-[10px]">
                                    {alert.severity}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-2">{alert.message}</p>
                                <p className="text-[10px] text-muted-foreground mt-1">
                                  {alert.timestamp.toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="p-8 text-center">
                        <Shield className="w-12 h-12 mx-auto mb-3 text-green-500" />
                        <p className="font-medium text-sm">No Active Alerts</p>
                        <p className="text-xs text-muted-foreground">All areas are currently safe</p>
                      </CardContent>
                    </Card>
                  )}

                  <div className="h-4" />
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {activeScreen === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full overflow-y-auto"
            >
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* User Info */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                          <User className="w-8 h-8 text-primary-foreground" />
                        </div>
                        <div>
                          <h2 className="font-bold">Juan Dela Cruz</h2>
                          <p className="text-sm text-muted-foreground">Resident - Barangay Bacoor</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" className="w-full">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </Button>
                        <Button variant="outline" size="sm" className="w-full text-red-500">
                          <LogOut className="w-4 h-4 mr-2" />
                          Logout
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Emergency Contacts */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm mb-3">Emergency Contacts</h3>
                      <div className="space-y-2">
                        {emergencyContacts.map((contact) => (
                          <button
                            key={contact.name}
                            onClick={() => handleEmergencyCall(contact.number)}
                            className="w-full flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <contact.icon className="w-5 h-5 text-primary" />
                              <div className="text-left">
                                <p className="font-medium text-sm">{contact.name}</p>
                                <p className="text-xs text-muted-foreground">{contact.number}</p>
                              </div>
                            </div>
                            <Phone className="w-4 h-4 text-green-500" />
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* App Settings */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm mb-3">Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bell className="w-4 h-4" />
                            <span className="text-sm">Push Notifications</span>
                          </div>
                          <Button variant="outline" size="sm" className="h-7 text-xs">On</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Volume2 className="w-4 h-4" />
                            <span className="text-sm">Alert Sound</span>
                          </div>
                          <Button variant="outline" size="sm" className="h-7 text-xs">On</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">Location Alerts</span>
                          </div>
                          <Button variant="outline" size="sm" className="h-7 text-xs">On</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* About */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm mb-3">About</h3>
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <p>Bacoor City Flood Early Warning System</p>
                        <p>Version 1.0.0</p>
                        <p>© 2024 Bacoor City DRRMO</p>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="h-4" />
                </div>
              </ScrollArea>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t bg-background">
        <div className="grid grid-cols-4 h-16">
          <button
            onClick={() => setActiveScreen('home')}
            className={`flex flex-col items-center justify-center gap-1 ${activeScreen === 'home' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>
          <button
            onClick={() => setActiveScreen('map')}
            className={`flex flex-col items-center justify-center gap-1 ${activeScreen === 'map' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Map className="w-5 h-5" />
            <span className="text-[10px]">Areas</span>
          </button>
          <button
            onClick={() => setActiveScreen('alerts')}
            className={`flex flex-col items-center justify-center gap-1 relative ${activeScreen === 'alerts' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Bell className="w-5 h-5" />
            {activeAlerts.length > 0 && (
              <span className="absolute top-1 right-1/4 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {activeAlerts.length}
              </span>
            )}
            <span className="text-[10px]">Alerts</span>
          </button>
          <button
            onClick={() => setActiveScreen('profile')}
            className={`flex flex-col items-center justify-center gap-1 ${activeScreen === 'profile' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </button>
        </div>
      </div>

      {/* Alert Detail Dialog */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className={`w-5 h-5 ${selectedAlert?.severity === 'EMERGENCY' ? 'text-red-500' : 'text-orange-500'}`} />
              Alert Details
            </DialogTitle>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4">
              <div>
                <Badge variant={selectedAlert.severity === 'EMERGENCY' ? 'destructive' : 'warning'}>
                  {selectedAlert.severity}
                </Badge>
              </div>
              <div>
                <p className="font-medium">{selectedAlert.title}</p>
                <p className="text-sm text-muted-foreground">{selectedAlert.message}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Location</p>
                  <p className="font-medium">{selectedAlert.barangayName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedAlert.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setSelectedAlert(null)}>
                  Close
                </Button>
                <Button className="flex-1" onClick={() => handleEmergencyCall('911')}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Emergency
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Emergency Dialog */}
      <Dialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-500 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Emergency Contacts
            </DialogTitle>
            <DialogDescription>
              Tap to call emergency services
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {emergencyContacts.map((contact) => (
              <button
                key={contact.name}
                onClick={() => handleEmergencyCall(contact.number)}
                className="w-full flex items-center justify-between p-4 rounded-lg bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <contact.icon className="w-6 h-6 text-red-500" />
                  <div className="text-left">
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-muted-foreground">{contact.number}</p>
                  </div>
                </div>
                <Phone className="w-5 h-5 text-green-500" />
              </button>
            ))}
          </div>
          <Button variant="outline" className="w-full" onClick={() => setShowEmergencyDialog(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
