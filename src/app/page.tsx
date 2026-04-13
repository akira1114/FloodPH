'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Bell,
  Brain,
  CloudRain,
  Droplets,
  MapPin,
  Radio,
  RefreshCw,
  Settings,
  Shield,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  BookOpen,
  Monitor,
  Users,
  User,
  LogOut,
  ChevronDown,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { SensorCard } from '@/components/dashboard/sensor-card';
import { AlertsPanel } from '@/components/dashboard/alerts-panel';
import { FloodMap } from '@/components/dashboard/flood-map';
import { WaterLevelChart } from '@/components/dashboard/water-level-chart';
import { RainfallChart } from '@/components/dashboard/rainfall-chart';
import { SystemStatus } from '@/components/dashboard/system-status';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { DocumentationSection } from '@/components/dashboard/documentation';
import { SettingsPanel } from '@/components/dashboard/settings-panel';
import { PredictiveAnalysis } from '@/components/dashboard/predictive-analysis';
import { NotificationsPanel } from '@/components/dashboard/notifications-panel';
import { AdminPanel } from '@/components/dashboard/admin-panel';
import { LoginPage } from '@/components/auth/login-page';

import { useFloodStore, useDashboardStats } from '@/lib/flood-store';
import { useAuthStore } from '@/lib/auth-store';
import { BACOOR_BARANGAYS, getWaterLevelStatus, getRainfallIntensity } from '@/lib/flood-utils';

// Simulated sensor data generator
function generateSensorReadings() {
  return BACOOR_BARANGAYS.slice(0, 20).map((barangay, index) => {
    const baseWaterLevel = Math.random() * 100;
    const waterLevel = Math.round(baseWaterLevel + Math.sin(Date.now() / 10000 + index) * 20);
    const status = getWaterLevelStatus(waterLevel);
    const rainfall = Math.round(Math.random() * 50 * 10) / 10;
    
    return {
      id: `sensor-${index + 1}`,
      sensorId: `SENSOR-${String(index + 1).padStart(3, '0')}`,
      sensorName: `${barangay.name} Sensor`,
      barangayName: barangay.name,
      waterLevel: Math.max(0, Math.min(150, waterLevel)),
      status: status as 'NORMAL' | 'ELEVATED' | 'WARNING' | 'CRITICAL',
      rainfall: rainfall,
      temperature: Math.round((25 + Math.random() * 10) * 10) / 10,
      humidity: Math.round((60 + Math.random() * 30) * 10) / 10,
      batteryLevel: Math.round(70 + Math.random() * 30),
      signalStrength: Math.round(80 + Math.random() * 20),
      timestamp: new Date(),
    };
  });
}

// Generate simulated alerts
function generateAlerts(readings: ReturnType<typeof generateSensorReadings>) {
  return readings
    .filter(r => r.status === 'WARNING' || r.status === 'CRITICAL')
    .slice(0, 5)
    .map((r, i) => ({
      id: `alert-${Date.now()}-${i}`,
      type: 'WATER_LEVEL',
      severity: r.status === 'CRITICAL' ? 'EMERGENCY' as const : 'WARNING' as const,
      title: `${r.status === 'CRITICAL' ? 'Critical' : 'Warning'}: Water Level Alert`,
      message: `Water level in ${r.barangayName} has reached ${r.waterLevel}cm. Immediate attention required.`,
      status: 'ACTIVE' as const,
      barangayName: r.barangayName,
      waterLevel: r.waterLevel,
      timestamp: new Date(Date.now() - Math.random() * 3600000),
    }));
}

// Generate historical data
function generateHistoricalData() {
  const data = [];
  const now = Date.now();
  
  for (let i = 24; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600000);
    const baseLevel = 35 + Math.sin(i / 4) * 20;
    
    data.push({
      timestamp,
      waterLevel: Math.round(baseLevel + Math.random() * 15),
      rainfall: Math.round(Math.random() * 30 * 10) / 10,
    });
  }
  
  return data;
}

export default function AdminDashboard() {
  const {
    sensorReadings,
    alerts,
    historicalData,
    isLoading,
    lastUpdate,
    setSensorReadings,
    setAlerts,
    setHistoricalData,
    setLoading,
    setLastUpdate,
  } = useFloodStore();
  
  const { user, token, isAuthenticated, isLoading: authLoading, logout, setLoading: setAuthLoading } = useAuthStore();
  const stats = useDashboardStats();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [activeTab, setActiveTab] = useState('monitoring');

  // Check auth on mount
  useEffect(() => {
    setAuthLoading(false);
  }, [setAuthLoading]);

  // Fetch data from API
  const fetchData = useCallback(async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const readings = generateSensorReadings();
      const generatedAlerts = generateAlerts(readings);
      const history = generateHistoricalData();
      
      setSensorReadings(readings);
      setAlerts(generatedAlerts);
      setHistoricalData(history);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [setSensorReadings, setAlerts, setHistoricalData, setLoading, setLastUpdate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchData]);

  const criticalSensors = sensorReadings.filter(s => s.status === 'CRITICAL');
  const warningSensors = sensorReadings.filter(s => s.status === 'WARNING' || s.status === 'ELEVATED');

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    logout();
  };

  // Show loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  // Admin Web Dashboard
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex h-14 sm:h-16 items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary text-primary-foreground shrink-0">
                <Droplets className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base lg:text-lg font-bold truncate">Bacoor City Flood Early Warning System</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">Admin Dashboard - Smart Flood Alarm Technology</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 shrink-0">
              {/* System Status Indicator */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-medium text-green-700 dark:text-green-400">Online</span>
              </div>
              
              {/* Last Update */}
              <div className="hidden md:block text-xs text-muted-foreground">
                {lastUpdate ? lastUpdate.toLocaleTimeString() : '---'}
              </div>
              
              {/* Refresh Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={fetchData}
                disabled={isLoading}
                className="h-8 sm:h-9 px-2 sm:px-3"
              >
                <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 sm:mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              
              {/* Auto Refresh Toggle */}
              <Button
                variant={autoRefresh ? 'default' : 'outline'}
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className="h-8 sm:h-9 px-2 sm:px-3"
              >
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 sm:mr-2" />
                <span className="hidden sm:inline">{autoRefresh ? 'Auto' : 'Manual'}</span>
              </Button>
              
              {/* Notifications */}
              <NotificationsPanel alerts={alerts} unreadCount={stats.activeAlerts} />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 sm:h-9 px-2 sm:px-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-1 sm:mr-2">
                      <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-foreground" />
                    </div>
                    <span className="hidden sm:inline text-xs">{user?.name || 'Admin'}</span>
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>
                    <div>
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-xs">
                    <Badge variant="outline" className="mr-2">{user?.role}</Badge>
                    {user?.role === 'ADMIN' ? 'Full Access' : user?.role === 'OPERATOR' ? 'Limited Access' : 'Read Only'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
        {/* Critical Alert Banner */}
        <AnimatePresence>
          {criticalSensors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 sm:mb-6"
            >
              <Alert variant="destructive" className="border-red-500 bg-red-50 dark:bg-red-950/50">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5" />
                <AlertTitle className="text-red-700 dark:text-red-400 font-bold text-sm sm:text-base">
                  CRITICAL FLOOD WARNING - {criticalSensors.length} Location(s)
                </AlertTitle>
                <AlertDescription className="text-red-600 dark:text-red-300 text-xs sm:text-sm">
                  <span className="block sm:inline">Critical: {criticalSensors.map(s => s.barangayName).slice(0, 3).join(', ')}{criticalSensors.length > 3 && '...'}</span>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    className="ml-0 sm:ml-4 mt-2 sm:mt-0 h-7 text-xs cursor-pointer"
                    onClick={() => setActiveTab('alerts')}
                  >
                    View Details
                  </Button>
                </AlertDescription>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Cards */}
        <div className="grid gap-2 sm:gap-4 grid-cols-2 lg:grid-cols-4 mb-4 sm:mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Sensors</CardTitle>
              <Radio className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="pb-3">
              <div className="text-lg sm:text-2xl font-bold">{stats.activeSensors}/{stats.totalSensors}</div>
              <Progress value={(stats.activeSensors / stats.totalSensors) * 100} className="mt-1.5 sm:mt-2 h-1.5 sm:h-2" />
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1.5 sm:mt-2">
                {((stats.activeSensors / stats.totalSensors) * 100).toFixed(0)}% operational
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Avg Water Level</CardTitle>
              <Droplets className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500" />
            </CardHeader>
            <CardContent className="pb-3">
              <div className="text-lg sm:text-2xl font-bold">{stats.averageWaterLevel.toFixed(1)} cm</div>
              <div className="flex items-center gap-1 mt-1.5 sm:mt-2">
                {stats.averageWaterLevel > 50 ? (
                  <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-red-500" />
                ) : stats.averageWaterLevel < 30 ? (
                  <TrendingDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-500" />
                ) : (
                  <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-500" />
                )}
                <span className="text-[10px] sm:text-xs text-muted-foreground">
                  {stats.averageWaterLevel > 50 ? 'Above normal' : stats.averageWaterLevel < 30 ? 'Normal' : 'Elevated'}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Current Rainfall</CardTitle>
              <CloudRain className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-500" />
            </CardHeader>
            <CardContent className="pb-3">
              <div className="text-lg sm:text-2xl font-bold">{stats.currentRainfall.toFixed(1)} mm/h</div>
              <Badge variant={stats.currentRainfall > 20 ? 'destructive' : 'secondary'} className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs">
                {getRainfallIntensity(stats.currentRainfall)}
              </Badge>
            </CardContent>
          </Card>

          <Card className={stats.activeAlerts > 0 ? 'border-red-500' : ''}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${stats.activeAlerts > 0 ? 'text-red-500' : 'text-muted-foreground'}`} />
            </CardHeader>
            <CardContent className="pb-3">
              <div className="text-lg sm:text-2xl font-bold text-red-600">{stats.activeAlerts}</div>
              <div className="flex gap-1 sm:gap-2 mt-1.5 sm:mt-2">
                <Badge variant="destructive" className="text-[10px] sm:text-xs">{stats.criticalAreas} Critical</Badge>
                <Badge variant="warning" className="text-[10px] sm:text-xs">{stats.warningAreas} Warning</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-3 sm:space-y-4">
          <div className="overflow-x-auto -mx-2 sm:mx-0 px-2 sm:px-0">
            <TabsList className="grid w-max sm:w-full grid-cols-8 min-w-[580px] sm:min-w-0 lg:w-auto lg:inline-grid gap-0.5 sm:gap-1">
              <TabsTrigger value="monitoring" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">Monitoring</TabsTrigger>
              <TabsTrigger value="map" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">Map</TabsTrigger>
              <TabsTrigger value="prediction" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">
                <Brain className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Prediction</span>
                <span className="sm:hidden">Pred</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">Analytics</TabsTrigger>
              <TabsTrigger value="alerts" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">Alerts</TabsTrigger>
              <TabsTrigger value="admin" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">
                <Users className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Admin</span>
              </TabsTrigger>
              <TabsTrigger value="docs" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">
                <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Docs</span>
                <span className="sm:hidden">Docs</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-[10px] sm:text-xs lg:text-sm px-2 sm:px-4">
                <Settings className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Settings</span>
                <span className="sm:hidden">Config</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Real-time Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-3 sm:space-y-4">
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                <Card>
                  <CardHeader className="p-3 sm:p-6">
                    <CardTitle className="text-sm sm:text-base">Sensor Network Status</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Real-time readings from {sensorReadings.length} monitoring stations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-6 pt-0">
                    <ScrollArea className="h-[300px] sm:h-[400px] pr-2 sm:pr-4">
                      <div className="grid gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-2">
                        {sensorReadings.map((sensor) => (
                          <SensorCard key={sensor.sensorId} sensor={sensor} />
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="p-3 sm:p-6">
                    <CardTitle className="text-sm sm:text-base">24-Hour Water Level Trend</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Historical water level data across monitoring stations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-6 pt-0">
                    <WaterLevelChart data={historicalData} />
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <QuickActions />
                <Card>
                  <CardHeader className="p-3 sm:p-6">
                    <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
                      <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5" />
                      Recent Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-6 pt-0">
                    <AlertsPanel alerts={alerts.slice(0, 5)} compact />
                  </CardContent>
                </Card>
                <SystemStatus />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="map" className="space-y-3 sm:space-y-4">
            <Card>
              <CardHeader className="p-3 sm:p-6">
                <CardTitle className="text-sm sm:text-base">Bacoor City Flood Monitoring Map</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Interactive map with drag, zoom, and sensor locations
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 sm:p-6 pt-0">
                <FloodMap sensors={sensorReadings} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prediction" className="space-y-4">
            <PredictiveAnalysis 
              historicalData={historicalData}
              currentWaterLevel={stats.averageWaterLevel}
              currentRainfall={stats.currentRainfall}
            />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Rainfall Intensity Analysis</CardTitle>
                  <CardDescription>24-hour rainfall pattern across monitoring stations</CardDescription>
                </CardHeader>
                <CardContent>
                  <RainfallChart data={historicalData} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment Summary</CardTitle>
                  <CardDescription>Flood risk levels by barangay</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.normalAreas}</div>
                        <div className="text-xs text-green-700 dark:text-green-300">Normal</div>
                      </div>
                      <div className="p-3 rounded-lg bg-yellow-100 dark:bg-yellow-900/30">
                        <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.warningAreas}</div>
                        <div className="text-xs text-yellow-700 dark:text-yellow-300">Warning</div>
                      </div>
                      <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{sensorReadings.filter(s => s.status === 'WARNING').length}</div>
                        <div className="text-xs text-orange-700 dark:text-orange-300">Elevated</div>
                      </div>
                      <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30">
                        <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.criticalAreas}</div>
                        <div className="text-xs text-red-700 dark:text-red-300">Critical</div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="text-sm font-medium mb-2">Highest Risk Areas</h4>
                      <div className="space-y-2">
                        {sensorReadings.sort((a, b) => b.waterLevel - a.waterLevel).slice(0, 5).map((sensor, index) => (
                          <div key={sensor.sensorId} className="flex items-center justify-between p-2 rounded bg-muted">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                              <span className="text-sm">{sensor.barangayName}</span>
                            </div>
                            <Badge variant={sensor.status === 'CRITICAL' ? 'destructive' : sensor.status === 'WARNING' ? 'warning' : 'secondary'}>
                              {sensor.waterLevel} cm
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>System events and notifications log</CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentActivity sensors={sensorReadings} alerts={alerts} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Alert Management</CardTitle>
                    <CardDescription>View and manage all active flood warnings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AlertsPanel alerts={alerts} />
                  </CardContent>
                </Card>
              </div>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Alert Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Total Active</span>
                        <Badge variant="destructive">{alerts.filter(a => a.status === 'ACTIVE').length}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Acknowledged</span>
                        <Badge variant="secondary">{alerts.filter(a => a.status === 'ACKNOWLEDGED').length}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Resolved Today</span>
                        <Badge variant="outline">{alerts.filter(a => a.status === 'RESOLVED').length}</Badge>
                      </div>
                      <Separator />
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Emergency</span>
                        <Badge variant="destructive">{alerts.filter(a => a.severity === 'EMERGENCY').length}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Critical</span>
                        <Badge variant="destructive">{alerts.filter(a => a.severity === 'CRITICAL').length}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Warning</span>
                        <Badge variant="warning">{alerts.filter(a => a.severity === 'WARNING').length}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Notification Channels</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-2 rounded bg-muted">
                        <div className="flex items-center gap-2">
                          <Bell className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">SMS Alerts</span>
                        </div>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-muted">
                        <div className="flex items-center gap-2">
                          <Radio className="h-4 w-4 text-red-500" />
                          <span className="text-sm">Siren System</span>
                        </div>
                        <Badge variant="outline">Standby</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="admin" className="space-y-4">
            <AdminPanel onRefresh={fetchData} />
          </TabsContent>

          <TabsContent value="docs" className="space-y-4">
            <DocumentationSection />
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <SettingsPanel />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t py-3 sm:py-4 mt-4 sm:mt-8 bg-muted/30">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-muted-foreground text-center md:text-left">
            <p>Smart Flood Alarm Technology - Bacoor City DRRMO</p>
            <div className="flex items-center gap-4">
              <span>System Version 1.0.0 | 2024</span>
              <span className="hidden sm:flex items-center gap-1">
                <Badge variant="outline" className="text-[10px]">
                  <Shield className="w-3 h-3 mr-1" />
                  Admin Mode
                </Badge>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
