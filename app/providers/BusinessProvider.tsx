'use client';

import { createContext, useContext, ReactNode } from 'react';

interface BusinessContextType {
  businessId: string;
  businessName: string;
  plan: string;
  isAuthenticated: boolean;
}

const defaultBusiness: BusinessContextType = {
  businessId: 'BUS-DEMO-001',
  businessName: 'Demo Business Inc.',
  plan: 'premium',
  isAuthenticated: true
};

const BusinessContext = createContext<BusinessContextType>(defaultBusiness);

export function BusinessProvider({ children }: { children: ReactNode }) {
  return (
    <BusinessContext.Provider value={defaultBusiness}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  return useContext(BusinessContext);
}
