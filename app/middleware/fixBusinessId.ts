// Simple middleware to ensure business ID is always available
export function ensureBusinessId() {
  // This would run on server-side to add business ID to requests
  // For now, we'll use client-side context
  
  return {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.',
    isAuthenticated: true
  };
}

// Hook to get business ID in any component
export function useBusinessId() {
  // In a real app, this would come from auth context
  return {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.',
    plan: 'premium'
  };
}
