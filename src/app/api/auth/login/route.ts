import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { randomBytes } from 'crypto';

// Simple password hashing (in production, use bcrypt)
function hashPassword(password: string): string {
  // Simple hash for demo - use bcrypt in production
  const hash = Buffer.from(password + 'flood-alert-salt').toString('base64');
  return hash;
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

function generateToken(): string {
  return randomBytes(32).toString('hex');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, expectedRole } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user
    let user = await db.user.findUnique({
      where: { email },
    });

    // Create demo users if they don't exist
    if (!user) {
      // Create demo admin user
      if (email === 'admin@bacoor.gov.ph') {
        user = await db.user.create({
          data: {
            email: 'admin@bacoor.gov.ph',
            password: hashPassword('admin123'),
            name: 'System Administrator',
            phone: '+63 912 345 6789',
            role: 'ADMIN',
            status: 'ACTIVE',
          },
        });
      }
      // Create demo operator user
      else if (email === 'operator@bacoor.gov.ph') {
        user = await db.user.create({
          data: {
            email: 'operator@bacoor.gov.ph',
            password: hashPassword('operator123'),
            name: 'System Operator',
            phone: '+63 917 123 4567',
            role: 'OPERATOR',
            status: 'ACTIVE',
          },
        });
      }
      // Create demo regular user
      else if (email === 'user@bacoor.gov.ph') {
        user = await db.user.create({
          data: {
            email: 'user@bacoor.gov.ph',
            password: hashPassword('user123'),
            name: 'Juan Dela Cruz',
            phone: '+63 918 987 6543',
            role: 'USER',
            status: 'ACTIVE',
          },
        });
      }
      else {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }
    }

    // Verify password
    if (!verifyPassword(password, user.password)) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if user is active
    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Account is inactive or suspended' },
        { status: 403 }
      );
    }

    // Check role for admin login
    if (expectedRole === 'ADMIN' && user.role !== 'ADMIN' && user.role !== 'OPERATOR') {
      return NextResponse.json(
        { error: 'Access denied. Admin privileges required.' },
        { status: 403 }
      );
    }

    // Create session
    const token = generateToken();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await db.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    // Update last login
    await db.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        status: user.status,
        barangayId: user.barangayId,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
