'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  BellOff,
  Database,
  Gauge,
  Mail,
  MessageSquare,
  Save,
  Settings as SettingsIcon,
  Shield,
  Smartphone,
  ToggleLeft,
  ToggleRight,
  Users,
  Volume2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Settings configuration type
interface SettingsConfig {
  thresholds: {
    normalLevel: number;
    elevatedLevel: number;
    warningLevel: number;
    criticalLevel: number;
    rainfallWarning: number;
    rainfallCritical: number;
  };
  notifications: {
    smsEnabled: boolean;
    pushEnabled: boolean;
    emailEnabled: boolean;
    sirenEnabled: boolean;
  };
  system: {
    refreshInterval: number;
    dataRetention: number;
    autoRefresh: boolean;
    alertSound: boolean;
  };
  recipients: Array<{
    id: string;
    name: string;
    role: string;
    phone: string;
    email: string;
    active: boolean;
  }>;
}

// Default settings
const defaultSettings: SettingsConfig = {
  thresholds: {
    normalLevel: 30,
    elevatedLevel: 50,
    warningLevel: 80,
    criticalLevel: 100,
    rainfallWarning: 20,
    rainfallCritical: 40,
  },
  notifications: {
    smsEnabled: true,
    pushEnabled: true,
    emailEnabled: false,
    sirenEnabled: true,
  },
  system: {
    refreshInterval: 30,
    dataRetention: 30,
    autoRefresh: true,
    alertSound: true,
  },
  recipients: [
    { id: '1', name: 'Mayor Office', role: 'LGU_OFFICIAL', phone: '+639171234567', email: 'mayor@bacoor.gov.ph', active: true },
    { id: '2', name: 'DRRMO Office', role: 'RESCUE_TEAM', phone: '+639181234567', email: 'drrmo@bacoor.gov.ph', active: true },
    { id: '3', name: 'Barangay Captain - Aniban I', role: 'BARANGAY_CAPTAIN', phone: '+639191234567', email: 'aniban1@bacoor.gov.ph', active: true },
  ],
};

export function SettingsPanel() {
  const [settings, setSettings] = useState<SettingsConfig>(defaultSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Load settings from API
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await fetch('/api/system/config');
        if (response.ok) {
          const data = await response.json();
          // Merge with defaults if needed
        }
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    };
    loadSettings();
  }, []);

  // Save settings
  const saveSettings = async () => {
    setSaveStatus('saving');
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateThreshold = (key: keyof SettingsConfig['thresholds'], value: number) => {
    setSettings(prev => ({
      ...prev,
      thresholds: { ...prev.thresholds, [key]: value }
    }));
  };

  const updateNotification = (key: keyof SettingsConfig['notifications'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }));
  };

  const updateSystem = (key: keyof SettingsConfig['system'], value: number | boolean) => {
    setSettings(prev => ({
      ...prev,
      system: { ...prev.system, [key]: value }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <SettingsIcon className="w-6 h-6" />
            System Settings
          </h2>
          <p className="text-muted-foreground">
            Configure alert thresholds, notifications, and system preferences
          </p>
        </div>
        <Button 
          onClick={saveSettings} 
          disabled={isLoading}
          variant={saveStatus === 'saved' ? 'default' : 'default'}
        >
          {saveStatus === 'saving' ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : saveStatus === 'saved' ? (
            <>
              <Shield className="w-4 h-4 mr-2 text-green-500" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      <Tabs defaultValue="thresholds" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="thresholds">
            <Gauge className="w-4 h-4 mr-2" />
            Thresholds
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="recipients">
            <Users className="w-4 h-4 mr-2" />
            Recipients
          </TabsTrigger>
          <TabsTrigger value="system">
            <Database className="w-4 h-4 mr-2" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Thresholds Tab */}
        <TabsContent value="thresholds" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-blue-500" />
                Water Level Thresholds
              </CardTitle>
              <CardDescription>
                Set water level thresholds for different alert levels (in centimeters)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Normal Level */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    Normal Level
                  </Label>
                  <Badge variant="outline">{settings.thresholds.normalLevel} cm</Badge>
                </div>
                <Slider
                  value={[settings.thresholds.normalLevel]}
                  onValueChange={([value]) => updateThreshold('normalLevel', value)}
                  max={50}
                  min={10}
                  step={5}
                />
              </div>

              {/* Elevated Level */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    Elevated Level
                  </Label>
                  <Badge variant="outline">{settings.thresholds.elevatedLevel} cm</Badge>
                </div>
                <Slider
                  value={[settings.thresholds.elevatedLevel]}
                  onValueChange={([value]) => updateThreshold('elevatedLevel', value)}
                  max={70}
                  min={30}
                  step={5}
                />
              </div>

              {/* Warning Level */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    Warning Level
                  </Label>
                  <Badge variant="outline">{settings.thresholds.warningLevel} cm</Badge>
                </div>
                <Slider
                  value={[settings.thresholds.warningLevel]}
                  onValueChange={([value]) => updateThreshold('warningLevel', value)}
                  max={100}
                  min={50}
                  step={5}
                />
              </div>

              {/* Critical Level */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    Critical Level
                  </Label>
                  <Badge variant="outline">{settings.thresholds.criticalLevel} cm</Badge>
                </div>
                <Slider
                  value={[settings.thresholds.criticalLevel]}
                  onValueChange={([value]) => updateThreshold('criticalLevel', value)}
                  max={150}
                  min={70}
                  step={5}
                />
              </div>

              <Separator />

              {/* Rainfall Thresholds */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Rainfall Warning (mm/h)</Label>
                    <Badge variant="outline">{settings.thresholds.rainfallWarning} mm/h</Badge>
                  </div>
                  <Slider
                    value={[settings.thresholds.rainfallWarning]}
                    onValueChange={([value]) => updateThreshold('rainfallWarning', value)}
                    max={50}
                    min={10}
                    step={5}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Rainfall Critical (mm/h)</Label>
                    <Badge variant="outline">{settings.thresholds.rainfallCritical} mm/h</Badge>
                  </div>
                  <Slider
                    value={[settings.thresholds.rainfallCritical]}
                    onValueChange={([value]) => updateThreshold('rainfallCritical', value)}
                    max={80}
                    min={20}
                    step={5}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* SMS Notifications */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-500" />
                    SMS Alerts
                  </div>
                  <Switch
                    checked={settings.notifications.smsEnabled}
                    onCheckedChange={(checked) => updateNotification('smsEnabled', checked)}
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Send SMS notifications to registered recipients when alerts are triggered.
                  Uses GSM module for reliable delivery.
                </p>
                <div className="mt-3 p-2 rounded bg-muted text-xs">
                  <div className="flex justify-between">
                    <span>Messages sent today</span>
                    <span className="font-medium">47</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery rate</span>
                    <span className="font-medium text-green-500">98.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Push Notifications */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-purple-500" />
                    Push Notifications
                  </div>
                  <Switch
                    checked={settings.notifications.pushEnabled}
                    onCheckedChange={(checked) => updateNotification('pushEnabled', checked)}
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Send push notifications to the mobile app for instant alerts on connected devices.
                </p>
                <div className="mt-3 p-2 rounded bg-muted text-xs">
                  <div className="flex justify-between">
                    <span>Active devices</span>
                    <span className="font-medium">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Push rate</span>
                    <span className="font-medium text-green-500">99.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Email Notifications */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-cyan-500" />
                    Email Alerts
                  </div>
                  <Switch
                    checked={settings.notifications.emailEnabled}
                    onCheckedChange={(checked) => updateNotification('emailEnabled', checked)}
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Send email notifications for detailed reports and daily summaries.
                </p>
                <div className="mt-3 p-2 rounded bg-muted text-xs">
                  <div className="flex justify-between">
                    <span>Emails sent today</span>
                    <span className="font-medium">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Open rate</span>
                    <span className="font-medium text-green-500">72.4%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Siren System */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-red-500" />
                    Community Siren
                  </div>
                  <Switch
                    checked={settings.notifications.sirenEnabled}
                    onCheckedChange={(checked) => updateNotification('sirenEnabled', checked)}
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Activate community sirens for critical alerts. Sirens can be heard within 500m radius.
                </p>
                <div className="mt-3 p-2 rounded bg-muted text-xs">
                  <div className="flex justify-between">
                    <span>Siren stations</span>
                    <span className="font-medium">10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last activation</span>
                    <span className="font-medium">2 days ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Recipients Tab */}
        <TabsContent value="recipients" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-green-500" />
                Alert Recipients
              </CardTitle>
              <CardDescription>
                Manage recipients who receive flood alerts and notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3 pr-4">
                  {settings.recipients.map((recipient) => (
                    <motion.div
                      key={recipient.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium">{recipient.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {recipient.role.replace('_', ' ').toLowerCase()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">{recipient.phone}</div>
                          <div className="text-xs text-muted-foreground">{recipient.email}</div>
                        </div>
                        <Switch
                          checked={recipient.active}
                          onCheckedChange={() => {}}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
              
              <div className="mt-4 pt-4 border-t">
                <Button variant="outline" className="w-full">
                  <Users className="w-4 h-4 mr-2" />
                  Add New Recipient
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-500" />
                  Data Refresh
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-refresh">Auto Refresh</Label>
                  <Switch
                    id="auto-refresh"
                    checked={settings.system.autoRefresh}
                    onCheckedChange={(checked) => updateSystem('autoRefresh', checked)}
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Refresh Interval</Label>
                    <Badge variant="outline">{settings.system.refreshInterval} seconds</Badge>
                  </div>
                  <Slider
                    value={[settings.system.refreshInterval]}
                    onValueChange={([value]) => updateSystem('refreshInterval', value)}
                    max={120}
                    min={5}
                    step={5}
                    disabled={!settings.system.autoRefresh}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-green-500" />
                  Data Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Data Retention Period</Label>
                    <Badge variant="outline">{settings.system.dataRetention} days</Badge>
                  </div>
                  <Slider
                    value={[settings.system.dataRetention]}
                    onValueChange={([value]) => updateSystem('dataRetention', value)}
                    max={365}
                    min={7}
                    step={7}
                  />
                </div>

                <div className="p-3 rounded bg-muted text-xs space-y-1">
                  <div className="flex justify-between">
                    <span>Total readings stored</span>
                    <span className="font-medium">1.2M</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Database size</span>
                    <span className="font-medium">245 MB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last backup</span>
                    <span className="font-medium">2 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  Alert Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="flex items-center justify-between p-3 rounded border">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4" />
                      <Label htmlFor="alert-sound">Dashboard Alert Sound</Label>
                    </div>
                    <Switch
                      id="alert-sound"
                      checked={settings.system.alertSound}
                      onCheckedChange={(checked) => updateSystem('alertSound', checked)}
                    />
                  </div>

                  <div className="p-3 rounded border text-center">
                    <div className="text-2xl font-bold text-green-500">Active</div>
                    <div className="text-xs text-muted-foreground">System Status</div>
                  </div>

                  <div className="p-3 rounded border text-center">
                    <div className="text-2xl font-bold">99.9%</div>
                    <div className="text-xs text-muted-foreground">Uptime (30 days)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
