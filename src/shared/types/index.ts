export interface Business {
  id: string;
  name: string;
  industry: string;
  size: 'micro' | 'small' | 'medium';
  verified: boolean;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  bulkTiers: BulkTier[];
  supplierId: string;
  category: string;
}

export interface BulkTier {
  quantity: number;
  price: number;
}

export interface GroupBuy {
  id: string;
  productId: string;
  targetQuantity: number;
  currentQuantity: number;
  targetPrice: number;
  currentPrice: number;
  endTime: Date;
  participants: string[];
}

export interface Order {
  id: string;
  businessId: string;
  items: OrderItem[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  total: number;
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Supplier {
  id: string;
  name: string;
  verified: boolean;
  rating: number;
  responseTime: number;
  categories: string[];
}
