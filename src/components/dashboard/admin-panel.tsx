'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Cpu,
  Settings,
  Bell,
  Database,
  Shield,
  Plus,
  Trash2,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  MapPin,
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  UserCheck,
  UserX,
  Key,
  Globe,
  Server,
  HardDrive,
  Wifi,
  Battery,
  Radio,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// Mock data for admin panel
const mockUsers = [
  { id: '1', name: 'John Admin', email: 'admin@bacoor.gov.ph', role: 'ADMIN', status: 'ACTIVE', lastLogin: new Date(), phone: '+63 912 345 6789' },
  { id: '2', name: 'Maria Operator', email: 'operator@bacoor.gov.ph', role: 'OPERATOR', status: 'ACTIVE', lastLogin: new Date(Date.now() - 3600000), phone: '+63 917 123 4567' },
  { id: '3', name: 'Pedro Viewer', email: 'viewer@bacoor.gov.ph', role: 'VIEWER', status: 'ACTIVE', lastLogin: new Date(Date.now() - 86400000), phone: '+63 918 987 6543' },
  { id: '4', name: 'Ana Manager', email: 'manager@bacoor.gov.ph', role: 'MANAGER', status: 'INACTIVE', lastLogin: new Date(Date.now() - 604800000), phone: '+63 919 456 7890' },
];

const mockSensors = [
  { id: 'SENSOR-001', name: 'Bacoor Central', barangay: 'Bacoor', status: 'ONLINE', battery: 95, signal: 98, lastUpdate: new Date() },
  { id: 'SENSOR-002', name: 'Zapote Station', barangay: 'Zapote', status: 'ONLINE', battery: 78, signal: 85, lastUpdate: new Date(Date.now() - 60000) },
  { id: 'SENSOR-003', name: 'Molino Check', barangay: 'Molino', status: 'OFFLINE', battery: 15, signal: 0, lastUpdate: new Date(Date.now() - 3600000) },
  { id: 'SENSOR-004', name: 'Dasmariñas Gate', barangay: 'Dasmariñas', status: 'ONLINE', battery: 88, signal: 92, lastUpdate: new Date(Date.now() - 30000) },
  { id: 'SENSOR-005', name: 'Talaba Station', barangay: 'Talaba', status: 'MAINTENANCE', battery: 45, signal: 60, lastUpdate: new Date(Date.now() - 7200000) },
];

const mockAlertRecipients = [
  { id: '1', name: 'DRRMO Office', type: 'SMS', contact: '+63 912 345 6789', active: true },
  { id: '2', name: 'Mayor Office', type: 'EMAIL', contact: 'mayor@bacoor.gov.ph', active: true },
  { id: '3', name: 'Fire Station', type: 'SMS', contact: '+63 917 123 4567', active: true },
  { id: '4', name: 'Police Station', type: 'BOTH', contact: '+63 918 987 6543', active: false },
];

interface AdminPanelProps {
  onRefresh?: () => void;
}

export function AdminPanel({ onRefresh }: AdminPanelProps) {
  const [users, setUsers] = useState(mockUsers);
  const [sensors, setSensors] = useState(mockSensors);
  const [recipients, setRecipients] = useState(mockAlertRecipients);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddSensor, setShowAddSensor] = useState(false);
  const [showAddRecipient, setShowAddRecipient] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState('users');

  // System stats
  const systemStats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'ACTIVE').length,
    totalSensors: sensors.length,
    onlineSensors: sensors.filter(s => s.status === 'ONLINE').length,
    offlineSensors: sensors.filter(s => s.status === 'OFFLINE').length,
    maintenanceSensors: sensors.filter(s => s.status === 'MAINTENANCE').length,
    totalRecipients: recipients.length,
    activeRecipients: recipients.filter(r => r.active).length,
  };

  // Filter users based on search
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter sensors based on search
  const filteredSensors = sensors.filter(s =>
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.barangay.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Admin Control Panel</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">Manage users, sensors, and system configuration</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Users</p>
                <p className="text-xl sm:text-2xl font-bold">{systemStats.activeUsers}/{systemStats.totalUsers}</p>
              </div>
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            </div>
            <Progress value={(systemStats.activeUsers / systemStats.totalUsers) * 100} className="mt-2 h-1" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Sensors</p>
                <p className="text-xl sm:text-2xl font-bold">{systemStats.onlineSensors}/{systemStats.totalSensors}</p>
              </div>
              <Radio className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
            </div>
            <Progress value={(systemStats.onlineSensors / systemStats.totalSensors) * 100} className="mt-2 h-1" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Offline</p>
                <p className="text-xl sm:text-2xl font-bold text-red-500">{systemStats.offlineSensors}</p>
              </div>
              <Wifi className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Recipients</p>
                <p className="text-xl sm:text-2xl font-bold">{systemStats.activeRecipients}/{systemStats.totalRecipients}</p>
              </div>
              <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
            </div>
            <Progress value={(systemStats.activeRecipients / systemStats.totalRecipients) * 100} className="mt-2 h-1" />
          </CardContent>
        </Card>
      </div>

      {/* Admin Tabs */}
      <Tabs value={activeAdminTab} onValueChange={setActiveAdminTab}>
        <TabsList className="grid w-full grid-cols-4 h-auto">
          <TabsTrigger value="users" className="text-xs sm:text-sm py-2">
            <Users className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Users</span>
          </TabsTrigger>
          <TabsTrigger value="sensors" className="text-xs sm:text-sm py-2">
            <Radio className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Sensors</span>
          </TabsTrigger>
          <TabsTrigger value="recipients" className="text-xs sm:text-sm py-2">
            <Bell className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Recipients</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="text-xs sm:text-sm py-2">
            <Server className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">System</span>
          </TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <CardTitle className="text-base sm:text-lg">User Management</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Manage system users and their access levels</CardDescription>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-9 w-full sm:w-48"
                    />
                  </div>
                  <Dialog open={showAddUser} onOpenChange={setShowAddUser}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add User
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New User</DialogTitle>
                        <DialogDescription>Create a new system user with appropriate access level.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" placeholder="Juan Dela Cruz" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="user@bacoor.gov.ph" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" placeholder="+63 912 345 6789" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="role">Role</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ADMIN">Admin - Full Access</SelectItem>
                              <SelectItem value="MANAGER">Manager - Limited Access</SelectItem>
                              <SelectItem value="OPERATOR">Operator - Basic Access</SelectItem>
                              <SelectItem value="VIEWER">Viewer - Read Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center justify-between">
                          <Label htmlFor="active">Active Account</Label>
                          <Switch id="active" defaultChecked />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddUser(false)}>Cancel</Button>
                        <Button onClick={() => setShowAddUser(false)}>Create User</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 pt-0">
              <ScrollArea className="h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">User</TableHead>
                      <TableHead className="text-xs hidden sm:table-cell">Role</TableHead>
                      <TableHead className="text-xs hidden md:table-cell">Phone</TableHead>
                      <TableHead className="text-xs hidden lg:table-cell">Last Login</TableHead>
                      <TableHead className="text-xs">Status</TableHead>
                      <TableHead className="text-xs text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-medium">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge variant={user.role === 'ADMIN' ? 'default' : user.role === 'MANAGER' ? 'secondary' : 'outline'} className="text-xs">
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs">{user.phone}</TableCell>
                        <TableCell className="hidden lg:table-cell text-xs text-muted-foreground">
                          {user.lastLogin.toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.status === 'ACTIVE' ? 'default' : 'secondary'} className="text-xs">
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Key className="w-4 h-4 mr-2" />
                                Reset Password
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                {user.status === 'ACTIVE' ? (
                                  <>
                                    <UserX className="w-4 h-4 mr-2" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <UserCheck className="w-4 h-4 mr-2" />
                                    Activate
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sensors Tab */}
        <TabsContent value="sensors" className="space-y-4">
          <Card>
            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <CardTitle className="text-base sm:text-lg">Sensor Management</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Configure and monitor sensor devices</CardDescription>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search sensors..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-9 w-full sm:w-48"
                    />
                  </div>
                  <Dialog open={showAddSensor} onOpenChange={setShowAddSensor}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Sensor
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Sensor</DialogTitle>
                        <DialogDescription>Register a new sensor device to the system.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="sensorId">Sensor ID</Label>
                          <Input id="sensorId" placeholder="SENSOR-XXX" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="sensorName">Sensor Name</Label>
                          <Input id="sensorName" placeholder="Location Name" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="barangay">Barangay</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select barangay" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="bacoor">Bacoor</SelectItem>
                              <SelectItem value="zapote">Zapote</SelectItem>
                              <SelectItem value="molino">Molino</SelectItem>
                              <SelectItem value="talaba">Talaba</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="lat">Latitude</Label>
                            <Input id="lat" placeholder="14.4589" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="lng">Longitude</Label>
                            <Input id="lng" placeholder="120.9747" />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddSensor(false)}>Cancel</Button>
                        <Button onClick={() => setShowAddSensor(false)}>Register Sensor</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 pt-0">
              <ScrollArea className="h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Sensor</TableHead>
                      <TableHead className="text-xs hidden sm:table-cell">Barangay</TableHead>
                      <TableHead className="text-xs hidden md:table-cell">Battery</TableHead>
                      <TableHead className="text-xs hidden md:table-cell">Signal</TableHead>
                      <TableHead className="text-xs">Status</TableHead>
                      <TableHead className="text-xs text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSensors.map((sensor) => (
                      <TableRow key={sensor.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${sensor.status === 'ONLINE' ? 'bg-green-500' : sensor.status === 'OFFLINE' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                            <div>
                              <p className="text-sm font-medium">{sensor.name}</p>
                              <p className="text-xs text-muted-foreground">{sensor.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-xs">{sensor.barangay}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <Battery className={`w-4 h-4 ${sensor.battery > 50 ? 'text-green-500' : sensor.battery > 20 ? 'text-yellow-500' : 'text-red-500'}`} />
                            <span className="text-xs">{sensor.battery}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <Wifi className={`w-4 h-4 ${sensor.signal > 70 ? 'text-green-500' : sensor.signal > 40 ? 'text-yellow-500' : 'text-red-500'}`} />
                            <span className="text-xs">{sensor.signal}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={sensor.status === 'ONLINE' ? 'default' : sensor.status === 'OFFLINE' ? 'destructive' : 'secondary'} className="text-xs">
                            {sensor.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Configure
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Restart
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Activity className="w-4 h-4 mr-2" />
                                View Logs
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Remove Sensor
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alert Recipients Tab */}
        <TabsContent value="recipients" className="space-y-4">
          <Card>
            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <CardTitle className="text-base sm:text-lg">Alert Recipients</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Manage who receives flood alerts</CardDescription>
                </div>
                <Dialog open={showAddRecipient} onOpenChange={setShowAddRecipient}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Recipient
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Alert Recipient</DialogTitle>
                      <DialogDescription>Add a new recipient to receive flood alerts.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="recipientName">Name/Organization</Label>
                        <Input id="recipientName" placeholder="DRRMO Office" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="contactType">Contact Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="SMS">SMS Only</SelectItem>
                            <SelectItem value="EMAIL">Email Only</SelectItem>
                            <SelectItem value="BOTH">Both SMS & Email</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="contactInfo">Contact Info</Label>
                        <Input id="contactInfo" placeholder="+63 912 345 6789 or email@example.com" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="recipientActive">Active</Label>
                        <Switch id="recipientActive" defaultChecked />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowAddRecipient(false)}>Cancel</Button>
                      <Button onClick={() => setShowAddRecipient(false)}>Add Recipient</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 pt-0">
              <ScrollArea className="h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Name</TableHead>
                      <TableHead className="text-xs hidden sm:table-cell">Type</TableHead>
                      <TableHead className="text-xs hidden md:table-cell">Contact</TableHead>
                      <TableHead className="text-xs">Status</TableHead>
                      <TableHead className="text-xs text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recipients.map((recipient) => (
                      <TableRow key={recipient.id}>
                        <TableCell className="font-medium text-sm">{recipient.name}</TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge variant="outline" className="text-xs">
                            {recipient.type === 'SMS' && <Phone className="w-3 h-3 mr-1" />}
                            {recipient.type === 'EMAIL' && <Mail className="w-3 h-3 mr-1" />}
                            {recipient.type === 'BOTH' && <Globe className="w-3 h-3 mr-1" />}
                            {recipient.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs">{recipient.contact}</TableCell>
                        <TableCell>
                          <Badge variant={recipient.active ? 'default' : 'secondary'} className="text-xs">
                            {recipient.active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                {recipient.active ? (
                                  <>
                                    <XCircle className="w-4 h-4 mr-2" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Activate
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* System Health */}
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">System Health</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Monitor system performance</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <Cpu className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">CPU Usage</p>
                      <p className="text-sm font-bold">23%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <HardDrive className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Memory</p>
                      <p className="text-sm font-bold">4.2 GB / 8 GB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <Database className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Database</p>
                      <p className="text-sm font-bold">1.2 GB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <Server className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Uptime</p>
                      <p className="text-sm font-bold">99.9%</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Services Status</h4>
                  <div className="space-y-2">
                    {[
                      { name: 'API Server', status: 'running', port: 3000 },
                      { name: 'WebSocket Server', status: 'running', port: 3003 },
                      { name: 'Database', status: 'running', port: 5432 },
                      { name: 'SMS Gateway', status: 'running', port: 8080 },
                    ].map((service) => (
                      <div key={service.name} className="flex items-center justify-between p-2 rounded bg-muted">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-sm">{service.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">:{service.port}</span>
                          <Badge variant="default" className="text-xs">Running</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Configuration */}
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">System Configuration</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Configure system settings</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-sm">Auto-refresh Data</Label>
                      <p className="text-xs text-muted-foreground">Automatically refresh sensor data</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-sm">SMS Alerts</Label>
                      <p className="text-xs text-muted-foreground">Send SMS for critical alerts</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-sm">Push Notifications</Label>
                      <p className="text-xs text-muted-foreground">Send push notifications</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-sm">Siren System</Label>
                      <p className="text-xs text-muted-foreground">Enable community siren</p>
                    </div>
                    <Switch />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-sm">Dark Mode</Label>
                      <p className="text-xs text-muted-foreground">Use dark theme</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Database Management */}
            <Card className="lg:col-span-2">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Database Management</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Manage system database and backups</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="grid gap-4 sm:grid-cols-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Export Database
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Upload className="w-4 h-4 mr-2" />
                    Import Database
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-yellow-600">
                    <Database className="w-4 h-4 mr-2" />
                    Clear Cache
                  </Button>
                </div>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Recent Backups</h4>
                  <div className="space-y-2">
                    {[
                      { date: 'Today, 2:00 AM', size: '1.2 GB', status: 'completed' },
                      { date: 'Yesterday, 2:00 AM', size: '1.1 GB', status: 'completed' },
                      { date: '2 days ago', size: '1.0 GB', status: 'completed' },
                    ].map((backup, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded bg-muted">
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{backup.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{backup.size}</span>
                          <Badge variant="default" className="text-xs">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {backup.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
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
