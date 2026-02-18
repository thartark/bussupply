import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Mock business data - in production, get from session/auth
const getBusinessData = (request: NextRequest) => {
  // Check for business ID in cookies, headers, or query params
  const cookieBusinessId = request.cookies.get('business_id')?.value;
  const headerBusinessId = request.headers.get('x-business-id');
  
  return {
    id: cookieBusinessId || headerBusinessId || 'BUS-DEMO-001',
    name: 'Demo Business Inc.',
    plan: 'premium',
    isAuthenticated: true
  };
};

export function middleware(request: NextRequest) {
  const businessData = getBusinessData(request);
  
  // Clone the request headers
  const requestHeaders = new Headers(request.headers);
  
  // Add business data to headers for server components
  requestHeaders.set('x-business-id', businessData.id);
  requestHeaders.set('x-business-name', businessData.name);
  requestHeaders.set('x-business-plan', businessData.plan);
  
  // Also set response headers for debugging
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  
  // Set a cookie with business ID if not present
  if (!request.cookies.get('business_id')) {
    response.cookies.set('business_id', businessData.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 1 week
    });
  }
  
  return response;
}

// Apply middleware to specific routes
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};
