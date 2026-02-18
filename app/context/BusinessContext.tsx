'use client';

import { createContext, useContext, ReactNode } from 'react';

interface Business {
  id: string;
  name: string;
  plan: string;
  isAuthenticated: boolean;
  email?: string;
}

interface BusinessContextType {
  business: Business;
  setBusiness: (business: Business) => void;
}

const defaultBusiness: Business = {
  id: 'BUS-DEMO-001',
  name: 'Demo Business Inc.',
  plan: 'premium',
  isAuthenticated: true,
  email: 'admin@demobusiness.com'
};

const BusinessContext = createContext<BusinessContextType>({
  business: defaultBusiness,
  setBusiness: () => {}
});

export function BusinessProvider({ children }: { children: ReactNode }) {
  // In a real app, you would fetch business data from API/session
  const business = defaultBusiness;
  
  const setBusiness = (newBusiness: Business) => {
    console.log('Business updated:', newBusiness);
    // In a real app, you would update session/API here
  };

  return (
    <BusinessContext.Provider value={{ business, setBusiness }}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusiness must be used within BusinessProvider');
  }
  return context;
}
