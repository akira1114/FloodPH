import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/analytics - Get analytics data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '24h'; // 24h, 7d, 30d
    const barangayId = searchParams.get('barangayId');

    // Calculate time range
    const now = new Date();
    let startDate = new Date();
    switch (period) {
      case '7d':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(startDate.getDate() - 30);
        break;
      default:
        startDate.setHours(startDate.getHours() - 24);
    }

    // Get water level readings
    const whereClause: Record<string, unknown> = {
      timestamp: { gte: startDate },
    };

    const waterLevels = await db.waterLevel.findMany({
      where: whereClause,
      include: {
        sensor: {
          include: {
            barangay: true,
          },
        },
      },
      orderBy: { timestamp: 'asc' },
    });

    // Get alerts
    const alertWhereClause: Record<string, unknown> = {
      timestamp: { gte: startDate },
    };
    if (barangayId) alertWhereClause.barangayId = barangayId;

    const alerts = await db.alert.findMany({
      where: alertWhereClause,
      include: {
        barangay: true,
      },
      orderBy: { timestamp: 'asc' },
    });

    // Calculate statistics
    const avgWaterLevel = waterLevels.length > 0
      ? waterLevels.reduce((sum, wl) => sum + wl.level, 0) / waterLevels.length
      : 0;

    const maxWaterLevel = waterLevels.length > 0
      ? Math.max(...waterLevels.map(wl => wl.level))
      : 0;

    const statusDistribution = {
      NORMAL: waterLevels.filter(wl => wl.status === 'NORMAL').length,
      ELEVATED: waterLevels.filter(wl => wl.status === 'ELEVATED').length,
      WARNING: waterLevels.filter(wl => wl.status === 'WARNING').length,
      CRITICAL: waterLevels.filter(wl => wl.status === 'CRITICAL').length,
    };

    // Group by hour for chart data
    const hourlyData = waterLevels.reduce((acc, wl) => {
      const hour = new Date(wl.timestamp).toISOString().slice(0, 13) + ':00:00';
      if (!acc[hour]) {
        acc[hour] = { timestamp: hour, levels: [], count: 0 };
      }
      acc[hour].levels.push(wl.level);
      acc[hour].count++;
      return acc;
    }, {} as Record<string, { timestamp: string; levels: number[]; count: number }>);

    const chartData = Object.values(hourlyData).map((data) => ({
      timestamp: data.timestamp,
      avgLevel: data.levels.reduce((a, b) => a + b, 0) / data.levels.length,
      maxLevel: Math.max(...data.levels),
      minLevel: Math.min(...data.levels),
      count: data.count,
    }));

    // Alerts by barangay
    const alertsByBarangay = alerts.reduce((acc, alert) => {
      const name = alert.barangay?.name || 'Unknown';
      if (!acc[name]) {
        acc[name] = 0;
      }
      acc[name]++;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({
      success: true,
      data: {
        period,
        startDate,
        endDate: now,
        summary: {
          totalReadings: waterLevels.length,
          avgWaterLevel: Math.round(avgWaterLevel * 100) / 100,
          maxWaterLevel,
          statusDistribution,
          totalAlerts: alerts.length,
          alertsByBarangay,
        },
        chartData,
        alerts: alerts.slice(0, 100),
      },
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
