import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/sensors/[id]/reading - Submit a new sensor reading
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const { 
      waterLevel, 
      rawDistance, 
      temperature, 
      humidity, 
      rainfall,
      batteryLevel,
      signalStrength 
    } = body;

    // Validate sensor exists
    const sensor = await db.sensor.findUnique({
      where: { id },
      include: { barangay: true },
    });

    if (!sensor) {
      return NextResponse.json(
        { success: false, error: 'Sensor not found' },
        { status: 404 }
      );
    }

    // Determine water level status
    let status = 'NORMAL';
    if (waterLevel >= 80) status = 'CRITICAL';
    else if (waterLevel >= 50) status = 'WARNING';
    else if (waterLevel >= 30) status = 'ELEVATED';

    // Create water level reading
    const waterLevelReading = await db.waterLevel.create({
      data: {
        sensorId: id,
        level: waterLevel,
        rawDistance,
        temperature,
        humidity,
        status,
      },
    });

    // Create rainfall data if provided
    let rainfallData = null;
    if (rainfall !== undefined) {
      rainfallData = await db.rainfallData.create({
        data: {
          sensorId: id,
          intensity: rainfall,
          accumulation: 0,
        },
      });
    }

    // Update sensor status
    await db.sensor.update({
      where: { id },
      data: {
        batteryLevel,
        signalStrength,
        updatedAt: new Date(),
      },
    });

    // Check if alert should be created
    if (status === 'WARNING' || status === 'CRITICAL') {
      const existingAlert = await db.alert.findFirst({
        where: {
          sensorId: id,
          status: 'ACTIVE',
          severity: status === 'CRITICAL' ? 'EMERGENCY' : 'WARNING',
        },
      });

      if (!existingAlert) {
        await db.alert.create({
          data: {
            type: 'WATER_LEVEL',
            severity: status === 'CRITICAL' ? 'EMERGENCY' : 'WARNING',
            title: `${status === 'CRITICAL' ? 'Critical' : 'Warning'}: Water Level Alert`,
            message: `Water level in ${sensor.barangay.name} has reached ${waterLevel}cm. Immediate attention required.`,
            status: 'ACTIVE',
            waterLevel,
            threshold: status === 'CRITICAL' ? 80 : 50,
            barangayId: sensor.barangayId,
            sensorId: id,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        waterLevel: waterLevelReading,
        rainfall: rainfallData,
        status,
      },
    });
  } catch (error) {
    console.error('Error submitting reading:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit reading' },
      { status: 500 }
    );
  }
}
