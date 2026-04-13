import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/sensors/[id] - Get single sensor with readings
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const sensor = await db.sensor.findUnique({
      where: { id },
      include: {
        barangay: true,
        waterLevels: {
          orderBy: { timestamp: 'desc' },
          take: 24,
        },
        rainfallData: {
          orderBy: { timestamp: 'desc' },
          take: 24,
        },
      },
    });

    if (!sensor) {
      return NextResponse.json(
        { success: false, error: 'Sensor not found' },
        { status: 404 }
      );
    }

    // Get historical data for the last 24 hours
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const historicalWaterLevels = await db.waterLevel.findMany({
      where: {
        sensorId: id,
        timestamp: { gte: twentyFourHoursAgo },
      },
      orderBy: { timestamp: 'asc' },
    });

    const historicalRainfall = await db.rainfallData.findMany({
      where: {
        sensorId: id,
        timestamp: { gte: twentyFourHoursAgo },
      },
      orderBy: { timestamp: 'asc' },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...sensor,
        historicalData: {
          waterLevels: historicalWaterLevels,
          rainfall: historicalRainfall,
        },
      },
    });
  } catch (error) {
    console.error('Error fetching sensor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sensor' },
      { status: 500 }
    );
  }
}

// PUT /api/sensors/[id] - Update sensor
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const sensor = await db.sensor.update({
      where: { id },
      data: {
        ...body,
        updatedAt: new Date(),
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
    console.error('Error updating sensor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update sensor' },
      { status: 500 }
    );
  }
}

// DELETE /api/sensors/[id] - Delete sensor
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await db.sensor.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Sensor deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting sensor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete sensor' },
      { status: 500 }
    );
  }
}
