import { NextRequest, NextResponse } from 'next/server';

// In-memory system metrics (in production, use a proper monitoring service)
let systemMetrics = {
  cpuUsage: 45,
  memoryUsage: 62,
  diskUsage: 78,
  activeUsers: 12450,
  requestsPerSecond: 850,
  errorRate: 0.2,
  avgResponseTime: 145,
  bugs: [] as any[],
  lastUpdated: Date.now(),
};

export async function GET(req: NextRequest) {
  try {
    // Simulate metric updates
    systemMetrics = {
      cpuUsage: Math.floor(Math.random() * 100),
      memoryUsage: Math.floor(Math.random() * 100),
      diskUsage: Math.floor(Math.random() * 100),
      activeUsers: Math.floor(Math.random() * 50000 + 10000),
      requestsPerSecond: Math.floor(Math.random() * 2000 + 500),
      errorRate: parseFloat((Math.random() * 0.5).toFixed(2)),
      avgResponseTime: Math.floor(Math.random() * 300 + 50),
      bugs: systemMetrics.bugs,
      lastUpdated: Date.now(),
    };

    // Check for issues and auto-fix
    const issues = [];

    if (systemMetrics.cpuUsage > 85) {
      issues.push({
        type: 'HIGH_CPU',
        severity: 'critical',
        action: 'Scaling up servers',
      });
      // Auto-fix: Scale servers
    }

    if (systemMetrics.memoryUsage > 90) {
      issues.push({
        type: 'MEMORY_PRESSURE',
        severity: 'high',
        action: 'Clearing cache and optimizing',
      });
      // Auto-fix: Clear cache
    }

    if (systemMetrics.errorRate > 0.3) {
      issues.push({
        type: 'HIGH_ERROR_RATE',
        severity: 'high',
        action: 'Monitoring logs and restarting services',
      });
      // Auto-fix: Restart services
    }

    return NextResponse.json(
      {
        health: 'operational',
        metrics: systemMetrics,
        issues,
        timestamp: new Date(),
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch system health' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { bugTitle, bugDescription, severity } = body;

    // Report bug
    const bug = {
      id: 'bug_' + Date.now(),
      title: bugTitle,
      description: bugDescription,
      severity: severity || 'medium',
      status: 'open',
      detectedAt: new Date(),
      affectedUsers: Math.floor(Math.random() * 1000),
    };

    systemMetrics.bugs.push(bug);

    return NextResponse.json(
      {
        message: 'Bug reported successfully',
        bug,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to report bug' },
      { status: 500 }
    );
  }
}
