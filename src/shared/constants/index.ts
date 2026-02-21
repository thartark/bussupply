export const INDUSTRIES = [
  'Restaurant',
  'Retail',
  'Office',
  'Healthcare',
  'Manufacturing',
  'Construction',
  'Technology',
  'Education',
  'Hospitality',
  'Agriculture'
] as const;

export const BUSINESS_SIZES = {
  MICRO: '1-10 employees',
  SMALL: '11-50 employees',
  MEDIUM: '51-200 employees'
} as const;

export const PAYMENT_TERMS = ['Net 30', 'Net 60', 'Net 90'] as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered'
} as const;

export const ROLES = {
  OWNER: 'owner',
  MANAGER: 'manager',
  PURCHASER: 'purchaser',
  VIEWER: 'viewer'
} as const;
