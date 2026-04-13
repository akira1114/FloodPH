import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/alerts/[id] - Get single alert
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const alert = await db.alert.findUnique({
      where: { id },
      include: {
        barangay: true,
        sensor: true,
        notifications: true,
      },
    });

    if (!alert) {
      return NextResponse.json(
        { success: false, error: 'Alert not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Error fetching alert:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch alert' },
      { status: 500 }
    );
  }
}

// PUT /api/alerts/[id] - Update alert
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const alert = await db.alert.update({
      where: { id },
      data: {
        ...body,
        updatedAt: new Date(),
      },
      include: {
        barangay: true,
        sensor: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: alert,
    });
  } catch (error) {
    console.error('Error updating alert:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update alert' },
      { status: 500 }
    );
  }
}
