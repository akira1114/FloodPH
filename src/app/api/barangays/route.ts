import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { BACOOR_BARANGAYS } from '@/lib/flood-utils';

// GET /api/barangays - Get all barangays
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const riskLevel = searchParams.get('riskLevel');

    const where: Record<string, unknown> = {};
    if (riskLevel) where.riskLevel = riskLevel;

    const barangays = await db.barangay.findMany({
      where,
      include: {
        sensors: true,
        _count: {
          select: {
            sensors: true,
            alerts: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    // If no barangays in DB, seed from constants
    if (barangays.length === 0) {
      const seededBarangays = await Promise.all(
        BACOOR_BARANGAYS.map((b) =>
          db.barangay.create({
            data: {
              name: b.name,
              code: b.code,
              latitude: b.latitude,
              longitude: b.longitude,
              elevation: 0,
              riskLevel: b.riskLevel,
            },
          })
        )
      );

      return NextResponse.json({
        success: true,
        data: seededBarangays,
        count: seededBarangays.length,
        seeded: true,
      });
    }

    return NextResponse.json({
      success: true,
      data: barangays,
      count: barangays.length,
    });
  } catch (error) {
    console.error('Error fetching barangays:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch barangays' },
      { status: 500 }
    );
  }
}
