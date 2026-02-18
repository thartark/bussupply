import { NextResponse } from 'next/server';

export async function GET() {
  const healthcheck = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      database: process.env.DATABASE_URL ? 'configured' : 'not_configured',
      nextjs: 'running',
      environment: process.env.NODE_ENV || 'development'
    }
  };
  
  return NextResponse.json(healthcheck);
}
