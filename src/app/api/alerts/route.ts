import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/alerts - Get all alerts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const severity = searchParams.get('severity');
    const barangayId = searchParams.get('barangayId');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build where clause
    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (severity) where.severity = severity;
    if (barangayId) where.barangayId = barangayId;

    const alerts = await db.alert.findMany({
      where,
      include: {
        barangay: true,
        sensor: true,
        notifications: true,
      },
      orderBy: { timestamp: 'desc' },
      take: limit,
      skip: offset,
    });

    // Get counts
    const totalCount = await db.alert.count({ where });
    const activeCount = await db.alert.count({ where: { status: 'ACTIVE' } });
    const criticalCount = await db.alert.count({ 
      where: { status: 'ACTIVE', severity: 'EMERGENCY' } 
    });

    return NextResponse.json({
      success: true,
      data: alerts,
      meta: {
        total: totalCount,
        active: activeCount,
        critical: criticalCount,
      },
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch alerts' },
      { status: 500 }
    );
  }
}

// POST /api/alerts - Create a new alert
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      type, 
      severity, 
      title, 
      message, 
      barangayId, 
      sensorId,
      waterLevel,
      threshold 
    } = body;

    // Validate required fields
    if (!type || !severity || !title || !message || !barangayId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const alert = await db.alert.create({
      data: {
        type,
        severity,
        title,
        message,
        status: 'ACTIVE',
        waterLevel,
        threshold,
        barangayId,
        sensorId,
      },
      include: {
        barangay: true,
        sensor: true,
      },
    });

    // TODO: Send notifications to recipients

    return NextResponse.json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Error creating alert:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create alert' },
      { status: 500 }
    );
  }
}
