import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { BACOOR_BARANGAYS } from '@/lib/flood-utils';

// GET /api/sensors - Get all sensors with latest readings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const barangayId = searchParams.get('barangayId');
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');

    // Build where clause
    const where: Record<string, unknown> = {};
    if (barangayId) where.barangayId = barangayId;
    if (status) where.status = status;

    const sensors = await db.sensor.findMany({
      where,
      include: {
        barangay: true,
        waterLevels: {
          orderBy: { timestamp: 'desc' },
          take: 1,
        },
        rainfallData: {
          orderBy: { timestamp: 'desc' },
          take: 1,
        },
      },
      take: limit,
      orderBy: { updatedAt: 'desc' },
    });

    // Transform data for frontend
    const sensorReadings = sensors.map((sensor) => {
      const latestWaterLevel = sensor.waterLevels[0];
      const latestRainfall = sensor.rainfallData[0];
      
      return {
        id: sensor.id,
        sensorId: sensor.deviceId,
        sensorName: sensor.name,
        barangayName: sensor.barangay.name,
        barangayId: sensor.barangayId,
        waterLevel: latestWaterLevel?.level || 0,
        status: latestWaterLevel?.status || 'NORMAL',
        rainfall: latestRainfall?.intensity || 0,
        temperature: latestWaterLevel?.temperature || 25,
        humidity: latestWaterLevel?.humidity || 60,
        batteryLevel: sensor.batteryLevel || 100,
        signalStrength: sensor.signalStrength || 100,
        timestamp: latestWaterLevel?.timestamp || sensor.updatedAt,
        type: sensor.type,
        firmwareVersion: sensor.firmwareVersion,
      };
    });

    return NextResponse.json({
      success: true,
      data: sensorReadings,
      count: sensorReadings.length,
    });
  } catch (error) {
    console.error('Error fetching sensors:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sensors' },
      { status: 500 }
    );
  }
}

// POST /api/sensors - Create a new sensor
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { deviceId, name, type, barangayId, firmwareVersion } = body;

    // Validate required fields
    if (!deviceId || !name || !type || !barangayId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if device ID already exists
    const existing = await db.sensor.findUnique({
      where: { deviceId },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Device ID already exists' },
        { status: 400 }
      );
    }

    const sensor = await db.sensor.create({
      data: {
        deviceId,
        name,
        type,
        barangayId,
        firmwareVersion,
        status: 'ACTIVE',
      },
      include: {
        barangay: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: sensor,
    });
  } catch (error) {
    console.error('Error creating sensor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create sensor' },
      { status: 500 }
    );
  }
}
