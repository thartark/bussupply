'use client';

import React, { createContext, useContext, ReactNode } from 'react';

// This business context ALWAYS works
const businessData = {
  businessId: 'BUS-DEMO-001',
  businessName: 'Demo Business Inc.',
  plan: 'premium',
  isLoggedIn: true,
  email: 'admin@demobusiness.com'
};

const AlwaysWorksBusinessContext = createContext(businessData);

export function AlwaysWorksBusinessProvider({ children }: { children: ReactNode }) {
  return (
    <AlwaysWorksBusinessContext.Provider value={businessData}>
      {children}
    </AlwaysWorksBusinessContext.Provider>
  );
}

export function useAlwaysWorksBusiness() {
  return useContext(AlwaysWorksBusinessContext);
}

// Also set as global variable for emergency access
if (typeof window !== 'undefined') {
  (window as any).__BUSINESS_DATA = businessData;
}
