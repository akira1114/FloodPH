import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/system/config - Get system configuration
export async function GET(request: NextRequest) {
  try {
    const configs = await db.systemConfig.findMany();
    
    // Convert to key-value object
    const configMap = configs.reduce((acc, config) => {
      acc[config.key] = {
        value: config.value,
        description: config.description,
        category: config.category,
      };
      return acc;
    }, {} as Record<string, { value: string; description: string | null; category: string }>);

    // Default configurations if empty
    const defaultConfig = {
      alertThresholds: {
        normal: 30,
        elevated: 50,
        warning: 80,
        critical: 100,
      },
      rainfallThresholds: {
        light: 2.5,
        moderate: 10,
        heavy: 20,
        intense: 40,
      },
      notifications: {
        smsEnabled: true,
        pushEnabled: true,
        sirenEnabled: true,
      },
      refreshInterval: 30000, // ms
      dataRetention: 30, // days
    };

    return NextResponse.json({
      success: true,
      data: Object.keys(configMap).length > 0 ? configMap : defaultConfig,
    });
  } catch (error) {
    console.error('Error fetching config:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch configuration' },
      { status: 500 }
    );
  }
}

// PUT /api/system/config - Update system configuration
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { key, value, description, category } = body;

    if (!key || value === undefined) {
      return NextResponse.json(
        { success: false, error: 'Key and value are required' },
        { status: 400 }
      );
    }

    const config = await db.systemConfig.upsert({
      where: { key },
      update: {
        value: String(value),
        description,
        category,
      },
      create: {
        key,
        value: String(value),
        description,
        category,
      },
    });

    return NextResponse.json({
      success: true,
      data: config,
    });
  } catch (error) {
    console.error('Error updating config:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update configuration' },
      { status: 500 }
    );
  }
}
