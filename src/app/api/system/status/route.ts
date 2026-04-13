import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/system/status - Get system status
export async function GET(request: NextRequest) {
  try {
    // Get sensor counts
    const totalSensors = await db.sensor.count();
    const activeSensors = await db.sensor.count({
      where: { status: 'ACTIVE' },
    });
    const offlineSensors = await db.sensor.count({
      where: { status: 'OFFLINE' },
    });

    // Get alert counts
    const activeAlerts = await db.alert.count({
      where: { status: 'ACTIVE' },
    });
    const criticalAlerts = await db.alert.count({
      where: { status: 'ACTIVE', severity: 'EMERGENCY' },
    });

    // Get recent readings count (last hour)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentReadings = await db.waterLevel.count({
      where: { timestamp: { gte: oneHourAgo } },
    });

    // Get barangay stats
    const barangays = await db.barangay.count();

    // System health
    const systemHealth = {
      database: 'online',
      api: 'online',
      websocket: 'online',
      lastUpdate: new Date().toISOString(),
    };

    // Calculate uptime (simulated)
    const uptimePercentage = 99.9;

    return NextResponse.json({
      success: true,
      data: {
        sensors: {
          total: totalSensors,
          active: activeSensors,
          offline: offlineSensors,
          maintenance: totalSensors - activeSensors - offlineSensors,
        },
        alerts: {
          active: activeAlerts,
          critical: criticalAlerts,
        },
        readings: {
          lastHour: recentReadings,
        },
        barangays,
        systemHealth,
        uptime: uptimePercentage,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching system status:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch system status' },
      { status: 500 }
    );
  }
}
