'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Cpu,
  Database,
  DollarSign,
  HardHat,
  MapPin,
  Network,
  Radio,
  Server,
  Shield,
  Thermometer,
  Timer,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';

// System Architecture Component
function SystemArchitecture() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        {/* Overview */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="w-5 h-5 text-blue-500" />
              System Architecture Overview
            </CardTitle>
            <CardDescription>
              Comprehensive IoT-based flood early warning system for Bacoor City
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {/* Layer 1 - Sensors */}
                  <div className="col-span-4 p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Layer 1: Field Sensors</h4>
                    <div className="flex justify-center gap-2">
                      {['Water Level Sensors', 'Rainfall Sensors', 'Temperature/Humidity'].map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Layer 2 - Communication */}
                  <div className="col-span-4 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Layer 2: Communication</h4>
                    <div className="flex justify-center gap-2">
                      {['GSM Module', 'WiFi Module', 'LoRa Gateway'].map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Layer 3 - Processing */}
                  <div className="col-span-2 p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Layer 3: Processing</h4>
                    <div className="flex justify-center gap-2">
                      <Badge variant="outline">ESP32/Arduino</Badge>
                      <Badge variant="outline">Edge Computing</Badge>
                    </div>
                  </div>
                  
                  {/* Layer 4 - Cloud */}
                  <div className="col-span-2 p-4 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Layer 4: Cloud Platform</h4>
                    <div className="flex justify-center gap-2">
                      <Badge variant="outline">Database</Badge>
                      <Badge variant="outline">API Server</Badge>
                    </div>
                  </div>
                  
                  {/* Layer 5 - Presentation */}
                  <div className="col-span-4 p-4 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Layer 5: Presentation & Alerts</h4>
                    <div className="flex justify-center gap-2">
                      {['Web Dashboard', 'Mobile App', 'SMS Alerts', 'Siren System'].map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Block Diagram */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-500" />
              Block Diagram
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Ultrasonic Sensor (HC-SR04)', desc: 'Water level measurement (0-400cm)', color: 'bg-blue-500' },
                { name: 'Float Switch Sensors', desc: 'Backup water level detection', color: 'bg-cyan-500' },
                { name: 'Rainfall Sensor', desc: 'Precipitation intensity monitoring', color: 'bg-green-500' },
                { name: 'ESP32 Microcontroller', desc: 'Data processing & communication', color: 'bg-purple-500' },
                { name: 'GSM Module (SIM800L)', desc: 'SMS notifications via cellular', color: 'bg-orange-500' },
                { name: 'WiFi Module (ESP32)', desc: 'Internet connectivity', color: 'bg-yellow-500' },
                { name: 'Solar Panel + Battery', desc: 'Power supply system', color: 'bg-red-500' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted"
                >
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div>
                    <div className="font-medium text-sm">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Flow */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-green-500" />
              Data Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { step: 1, action: 'Sensor reads water level', time: 'Real-time' },
                { step: 2, action: 'Data processed by ESP32', time: '< 100ms' },
                { step: 3, action: 'Threshold comparison', time: '< 50ms' },
                { step: 4, action: 'Data transmission to server', time: '1-5 sec' },
                { step: 5, action: 'Database storage', time: '< 500ms' },
                { step: 6, action: 'Dashboard update', time: '< 1 sec' },
                { step: 7, action: 'Alert notification (SMS/Push)', time: '5-30 sec' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-2 rounded bg-muted/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <span className="text-sm">{item.action}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{item.time}</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Hardware Specifications Component
function HardwareSpecifications() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {/* Water Level Sensor */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Thermometer className="w-4 h-4 text-blue-500" />
              </div>
              Ultrasonic Water Level Sensor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model</span>
                <span className="font-medium">HC-SR04 / JSN-SR04T</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Range</span>
                <span className="font-medium">2cm - 400cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Accuracy</span>
                <span className="font-medium">±3mm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operating Voltage</span>
                <span className="font-medium">5V DC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Draw</span>
                <span className="font-medium">15mA</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱150 - ₱500</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rainfall Sensor */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-cyan-100 dark:bg-cyan-900 flex items-center justify-center">
                <HardHat className="w-4 h-4 text-cyan-500" />
              </div>
              Rainfall Sensor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="font-medium">Tipping Bucket Rain Gauge</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Resolution</span>
                <span className="font-medium">0.2mm per tip</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Capacity</span>
                <span className="font-medium">0-100mm/hour</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operating Voltage</span>
                <span className="font-medium">3.3V - 5V DC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Material</span>
                <span className="font-medium">Weather-resistant ABS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱300 - ₱800</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Microcontroller */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-purple-500" />
              </div>
              ESP32 Microcontroller
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">CPU</span>
                <span className="font-medium">Dual-core 240MHz</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">WiFi</span>
                <span className="font-medium">802.11 b/g/n</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bluetooth</span>
                <span className="font-medium">v4.2 BR/EDR + BLE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Flash Memory</span>
                <span className="font-medium">4MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GPIO Pins</span>
                <span className="font-medium">34 pins</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱200 - ₱600</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* GSM Module */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                <Radio className="w-4 h-4 text-orange-500" />
              </div>
              GSM Module (SIM800L)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network</span>
                <span className="font-medium">GSM/GPRS Quad-band</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operating Voltage</span>
                <span className="font-medium">3.4V - 4.4V</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">SMS Support</span>
                <span className="font-medium">SMS Text & PDU mode</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Draw</span>
                <span className="font-medium">Up to 2A (peak)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">SIM Card</span>
                <span className="font-medium">Micro SIM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱150 - ₱400</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Solar Power System */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center">
                <Zap className="w-4 h-4 text-yellow-500" />
              </div>
              Solar Power System
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Solar Panel</span>
                <span className="font-medium">10W - 20W Monocrystalline</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Battery</span>
                <span className="font-medium">12V 7Ah Lead-acid / Li-ion</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Charge Controller</span>
                <span className="font-medium">PWM/MPPT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Autonomy</span>
                <span className="font-medium">3-5 days backup</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weatherproof</span>
                <span className="font-medium">IP65 rated enclosure</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱2,000 - ₱5,000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Siren System */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-red-100 dark:bg-red-900 flex items-center justify-center">
                <Shield className="w-4 h-4 text-red-500" />
              </div>
              Community Siren System
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="font-medium">Electronic Siren</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sound Output</span>
                <span className="font-medium">110-130 dB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Range</span>
                <span className="font-medium">500m - 1km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operating Voltage</span>
                <span className="font-medium">12V - 24V DC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tones</span>
                <span className="font-medium">Multiple alert patterns</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-medium">₱1,500 - ₱5,000</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Implementation Timeline
function ImplementationTimeline() {
  const phases = [
    {
      phase: 'Phase 1: Planning & Design',
      duration: 'Month 1-2',
      tasks: [
        'Requirements gathering and stakeholder consultation',
        'Site survey and barangay risk assessment',
        'System design and architecture planning',
        'Budget proposal and approval',
        'Procurement planning',
      ],
      status: 'completed',
    },
    {
      phase: 'Phase 2: Hardware Development',
      duration: 'Month 3-4',
      tasks: [
        'Sensor prototype development',
        'Microcontroller programming',
        'Communication module integration',
        'Weatherproof enclosure design',
        'Power system assembly',
      ],
      status: 'in-progress',
    },
    {
      phase: 'Phase 3: Software Development',
      duration: 'Month 4-6',
      tasks: [
        'Database design and setup',
        'API development',
        'Web dashboard implementation',
        'Mobile app development',
        'Notification system integration',
      ],
      status: 'in-progress',
    },
    {
      phase: 'Phase 4: Testing & Validation',
      duration: 'Month 6-7',
      tasks: [
        'Unit testing of sensors',
        'Integration testing',
        'Field testing at pilot sites',
        'Performance optimization',
        'User acceptance testing',
      ],
      status: 'pending',
    },
    {
      phase: 'Phase 5: Deployment',
      duration: 'Month 8-10',
      tasks: [
        'Installation at prioritized barangays',
        'LGU staff training',
        'Community orientation',
        'System go-live',
        'Documentation and handover',
      ],
      status: 'pending',
    },
    {
      phase: 'Phase 6: Monitoring & Scaling',
      duration: 'Month 11-12+',
      tasks: [
        'Continuous monitoring',
        'Maintenance scheduling',
        'Expansion to additional barangays',
        'System upgrades and improvements',
        'Annual review and reporting',
      ],
      status: 'pending',
    },
  ];

  return (
    <div className="space-y-4">
      {phases.map((phase, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={phase.status === 'in-progress' ? 'border-primary' : ''}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{phase.phase}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{phase.duration}</Badge>
                  <Badge variant={
                    phase.status === 'completed' ? 'default' :
                    phase.status === 'in-progress' ? 'secondary' : 'outline'
                  }>
                    {phase.status === 'completed' ? 'Completed' :
                     phase.status === 'in-progress' ? 'In Progress' : 'Pending'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {phase.tasks.map((task, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      phase.status === 'completed' ? 'bg-green-500' :
                      phase.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                    }`} />
                    {task}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

// Budget Estimation
function BudgetEstimation() {
  const categories = [
    {
      name: 'Sensor Hardware (per unit)',
      items: [
        { item: 'Ultrasonic Sensor (HC-SR04)', qty: 1, unitCost: 300, total: 300 },
        { item: 'Rainfall Sensor', qty: 1, unitCost: 500, total: 500 },
        { item: 'ESP32 Development Board', qty: 1, unitCost: 350, total: 350 },
        { item: 'GSM Module (SIM800L)', qty: 1, unitCost: 250, total: 250 },
        { item: 'Solar Panel (10W)', qty: 1, unitCost: 800, total: 800 },
        { item: 'Battery (12V 7Ah)', qty: 1, unitCost: 1200, total: 1200 },
        { item: 'Enclosure (IP65)', qty: 1, unitCost: 500, total: 500 },
        { item: 'Miscellaneous (wires, connectors)', qty: 1, unitCost: 300, total: 300 },
      ],
    },
    {
      name: 'Community Siren System (per unit)',
      items: [
        { item: 'Electronic Siren (120dB)', qty: 1, unitCost: 3000, total: 3000 },
        { item: 'Solar Panel (20W)', qty: 1, unitCost: 1500, total: 1500 },
        { item: 'Battery (12V 20Ah)', qty: 1, unitCost: 2500, total: 2500 },
        { item: 'Mounting & Installation', qty: 1, unitCost: 1000, total: 1000 },
      ],
    },
    {
      name: 'Software & Infrastructure',
      items: [
        { item: 'Server Hosting (annual)', qty: 1, unitCost: 24000, total: 24000 },
        { item: 'Domain & SSL Certificate', qty: 1, unitCost: 3000, total: 3000 },
        { item: 'SMS Credits (10,000 messages)', qty: 5, unitCost: 1000, total: 5000 },
        { item: 'Mobile App Development', qty: 1, unitCost: 150000, total: 150000 },
      ],
    },
  ];

  const calculateTotal = (items: Array<{ total: number }>) => 
    items.reduce((sum, item) => sum + item.total, 0);

  const sensorUnitCost = calculateTotal(categories[0].items);
  const sirenUnitCost = calculateTotal(categories[1].items);
  const softwareCost = calculateTotal(categories[2].items);

  // Scenario: 20 sensors, 10 sirens
  const deploymentScenario = {
    sensors: 20,
    sirens: 10,
    get sensorTotal() { return this.sensors * sensorUnitCost; },
    get sirenTotal() { return this.sirens * sirenUnitCost; },
    get grandTotal() { return this.sensorTotal + this.sirenTotal + softwareCost; },
  };

  return (
    <div className="space-y-4">
      {/* Cost Breakdown */}
      {categories.map((category, catIndex) => (
        <Card key={catIndex}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center justify-between">
              {category.name}
              <Badge variant="outline">
                ₱{calculateTotal(category.items).toLocaleString()}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {category.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.item}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs">x{item.qty}</span>
                    <span className="w-20 text-right">₱{item.unitCost.toLocaleString()}</span>
                    <span className="w-24 text-right font-medium">₱{item.total.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Deployment Scenario */}
      <Card className="border-primary">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-500" />
            Deployment Scenario (Phase 1)
          </CardTitle>
          <CardDescription>
            Initial deployment covering 20 flood-prone barangays
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 rounded bg-muted">
              <span>Sensor Units ({deploymentScenario.sensors} units)</span>
              <span className="font-bold">₱{deploymentScenario.sensorTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded bg-muted">
              <span>Siren Systems ({deploymentScenario.sirens} units)</span>
              <span className="font-bold">₱{deploymentScenario.sirenTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded bg-muted">
              <span>Software & Infrastructure</span>
              <span className="font-bold">₱{softwareCost.toLocaleString()}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center p-3 rounded bg-primary/10 border border-primary">
              <span className="font-semibold text-lg">Total Estimated Budget</span>
              <span className="font-bold text-lg text-primary">
                ₱{deploymentScenario.grandTotal.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Risk Assessment
function RiskAssessment() {
  const risks = [
    {
      risk: 'Sensor vandalism or theft',
      likelihood: 'Medium',
      impact: 'High',
      mitigation: 'Install sensors in secure locations; use tamper-proof enclosures; community watch programs',
    },
    {
      risk: 'Power supply failure',
      likelihood: 'Medium',
      impact: 'High',
      mitigation: 'Solar panels with battery backup; dual power system; regular maintenance checks',
    },
    {
      risk: 'Network connectivity issues',
      likelihood: 'Low',
      impact: 'Medium',
      mitigation: 'Dual communication (GSM + WiFi); local data caching; automatic reconnection',
    },
    {
      risk: 'Sensor calibration drift',
      likelihood: 'Medium',
      impact: 'Medium',
      mitigation: 'Regular calibration schedule; redundant sensors; automatic drift detection',
    },
    {
      risk: 'False alarms',
      likelihood: 'Low',
      impact: 'Medium',
      mitigation: 'Multi-point verification; threshold tuning; community education',
    },
    {
      risk: 'Extreme weather damage',
      likelihood: 'Medium',
      impact: 'High',
      mitigation: 'IP65+ rated enclosures; elevated mounting; surge protection',
    },
    {
      risk: 'System obsolescence',
      likelihood: 'Low',
      impact: 'Medium',
      mitigation: 'Modular design; regular firmware updates; technology refresh plan',
    },
    {
      risk: 'Budget constraints',
      likelihood: 'Medium',
      impact: 'High',
      mitigation: 'Phased implementation; grant funding; LGU budget allocation',
    },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-orange-500" />
            Risk Assessment Matrix
          </CardTitle>
          <CardDescription>
            Identified risks and mitigation strategies for the flood early warning system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px]">
            <div className="space-y-3 pr-4">
              {risks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 rounded-lg border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{item.risk}</h4>
                    <div className="flex gap-2">
                      <Badge variant={
                        item.likelihood === 'High' ? 'destructive' :
                        item.likelihood === 'Medium' ? 'secondary' : 'outline'
                      }>
                        {item.likelihood} Likelihood
                      </Badge>
                      <Badge variant={
                        item.impact === 'High' ? 'destructive' :
                        item.impact === 'Medium' ? 'secondary' : 'outline'
                      }>
                        {item.impact} Impact
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Mitigation:</strong> {item.mitigation}
                  </p>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}

// Main Documentation Component
export function DocumentationSection() {
  const [activeTab, setActiveTab] = useState('architecture');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            System Documentation
          </h2>
          <p className="text-muted-foreground">
            Comprehensive technical documentation for the Smart Flood Alarm Technology
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="architecture">
            <Network className="w-4 h-4 mr-2 hidden sm:block" />
            Architecture
          </TabsTrigger>
          <TabsTrigger value="hardware">
            <Cpu className="w-4 h-4 mr-2 hidden sm:block" />
            Hardware
          </TabsTrigger>
          <TabsTrigger value="timeline">
            <Timer className="w-4 h-4 mr-2 hidden sm:block" />
            Timeline
          </TabsTrigger>
          <TabsTrigger value="budget">
            <DollarSign className="w-4 h-4 mr-2 hidden sm:block" />
            Budget
          </TabsTrigger>
          <TabsTrigger value="risks">
            <Shield className="w-4 h-4 mr-2 hidden sm:block" />
            Risks
          </TabsTrigger>
        </TabsList>

        <TabsContent value="architecture" className="mt-4">
          <SystemArchitecture />
        </TabsContent>
        <TabsContent value="hardware" className="mt-4">
          <HardwareSpecifications />
        </TabsContent>
        <TabsContent value="timeline" className="mt-4">
          <ImplementationTimeline />
        </TabsContent>
        <TabsContent value="budget" className="mt-4">
          <BudgetEstimation />
        </TabsContent>
        <TabsContent value="risks" className="mt-4">
          <RiskAssessment />
        </TabsContent>
      </Tabs>
    </div>
  );
}
