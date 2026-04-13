import { createServer } from 'http'
import { Server } from 'socket.io'

const httpServer = createServer()
const io = new Server(httpServer, {
  path: '/',
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },
  pingTimeout: 60000,
  pingInterval: 25000,
})

// Types
interface SensorReading {
  id: string
  sensorId: string
  sensorName: string
  barangayName: string
  waterLevel: number
  status: 'NORMAL' | 'ELEVATED' | 'WARNING' | 'CRITICAL'
  rainfall: number
  temperature: number
  humidity: number
  batteryLevel: number
  signalStrength: number
  timestamp: Date
}

interface AlertData {
  id: string
  type: string
  severity: 'INFO' | 'WARNING' | 'CRITICAL' | 'EMERGENCY'
  title: string
  message: string
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED' | 'DISMISSED'
  barangayName: string
  waterLevel: number
  timestamp: Date
}

// Barangays in Bacoor City
const BACOOR_BARANGAYS = [
  { id: '1', name: 'Alima', riskLevel: 'HIGH' },
  { id: '2', name: 'Aniban I', riskLevel: 'CRITICAL' },
  { id: '3', name: 'Aniban II', riskLevel: 'CRITICAL' },
  { id: '4', name: 'Aniban III', riskLevel: 'HIGH' },
  { id: '5', name: 'Bacoor Bay', riskLevel: 'CRITICAL' },
  { id: '6', name: 'Banalo', riskLevel: 'HIGH' },
  { id: '7', name: 'Bukal', riskLevel: 'MODERATE' },
  { id: '8', name: 'Cabuco', riskLevel: 'MODERATE' },
  { id: '9', name: 'C Queens Row', riskLevel: 'LOW' },
  { id: '10', name: 'Dulong Bayan', riskLevel: 'MODERATE' },
  { id: '11', name: 'Habayan', riskLevel: 'LOW' },
  { id: '12', name: 'Hilandayan', riskLevel: 'MODERATE' },
  { id: '13', name: 'Ligas I', riskLevel: 'HIGH' },
  { id: '14', name: 'Ligas II', riskLevel: 'HIGH' },
  { id: '15', name: 'Ligas III', riskLevel: 'CRITICAL' },
  { id: '16', name: 'Mabolo I', riskLevel: 'MODERATE' },
  { id: '17', name: 'Mabolo II', riskLevel: 'HIGH' },
  { id: '18', name: 'Mabolo III', riskLevel: 'HIGH' },
  { id: '19', name: 'Mandalay', riskLevel: 'MODERATE' },
  { id: '20', name: 'Mambog I', riskLevel: 'LOW' },
]

// Helper functions
function getWaterLevelStatus(level: number): 'NORMAL' | 'ELEVATED' | 'WARNING' | 'CRITICAL' {
  if (level < 30) return 'NORMAL'
  if (level < 50) return 'ELEVATED'
  if (level < 80) return 'WARNING'
  return 'CRITICAL'
}

function generateSensorReadings(): SensorReading[] {
  return BACOOR_BARANGAYS.map((barangay, index) => {
    const baseWaterLevel = Math.random() * 100
    const waterLevel = Math.round(baseWaterLevel + Math.sin(Date.now() / 10000 + index) * 20)
    const status = getWaterLevelStatus(waterLevel)
    
    return {
      id: `sensor-${index + 1}`,
      sensorId: `SENSOR-${String(index + 1).padStart(3, '0')}`,
      sensorName: `${barangay.name} Sensor`,
      barangayName: barangay.name,
      waterLevel: Math.max(0, Math.min(150, waterLevel)),
      status,
      rainfall: Math.round(Math.random() * 50 * 10) / 10,
      temperature: Math.round((25 + Math.random() * 10) * 10) / 10,
      humidity: Math.round((60 + Math.random() * 30) * 10) / 10,
      batteryLevel: Math.round(70 + Math.random() * 30),
      signalStrength: Math.round(80 + Math.random() * 20),
      timestamp: new Date(),
    }
  })
}

function generateAlerts(readings: SensorReading[]): AlertData[] {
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
    }))
}

// Connection tracking
const connectedClients = new Set<string>()

// Broadcast sensor updates every 5 seconds
setInterval(() => {
  if (connectedClients.size > 0) {
    const readings = generateSensorReadings()
    const alerts = generateAlerts(readings)
    
    io.emit('sensor-update', {
      readings,
      timestamp: new Date().toISOString(),
    })
    
    // Only emit alerts if there are critical/warning situations
    const criticalAlerts = alerts.filter(a => a.severity === 'EMERGENCY')
    if (criticalAlerts.length > 0) {
      io.emit('alert-update', {
        alerts: criticalAlerts,
        timestamp: new Date().toISOString(),
      })
    }
    
    console.log(`Broadcasting updates to ${connectedClients.size} clients`)
  }
}, 5000)

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)
  connectedClients.add(socket.id)
  
  // Send initial data
  const initialReadings = generateSensorReadings()
  const initialAlerts = generateAlerts(initialReadings)
  
  socket.emit('initial-data', {
    sensors: initialReadings,
    alerts: initialAlerts,
    timestamp: new Date().toISOString(),
  })
  
  // Handle client requests
  socket.on('request-sensor-data', () => {
    const readings = generateSensorReadings()
    socket.emit('sensor-update', {
      readings,
      timestamp: new Date().toISOString(),
    })
  })
  
  socket.on('request-alerts', () => {
    const readings = generateSensorReadings()
    const alerts = generateAlerts(readings)
    socket.emit('alert-update', {
      alerts,
      timestamp: new Date().toISOString(),
    })
  })
  
  // Handle test alerts
  socket.on('trigger-test-alert', () => {
    const testAlert: AlertData = {
      id: `test-alert-${Date.now()}`,
      type: 'SYSTEM',
      severity: 'WARNING',
      title: 'Test Alert',
      message: 'This is a test alert from the system.',
      status: 'ACTIVE',
      barangayName: 'Test Location',
      waterLevel: 55,
      timestamp: new Date(),
    }
    
    io.emit('alert-update', {
      alerts: [testAlert],
      timestamp: new Date().toISOString(),
      isTest: true,
    })
    
    console.log('Test alert triggered')
  })
  
  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
    connectedClients.delete(socket.id)
  })
  
  socket.on('error', (error) => {
    console.error(`Socket error (${socket.id}):`, error)
  })
})

const PORT = 3003
httpServer.listen(PORT, () => {
  console.log(`Flood Real-time Service running on port ${PORT}`)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Received SIGTERM signal, shutting down server...')
  httpServer.close(() => {
    console.log('Flood Real-time Service closed')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  console.log('Received SIGINT signal, shutting down server...')
  httpServer.close(() => {
    console.log('Flood Real-time Service closed')
    process.exit(0)
  })
})
