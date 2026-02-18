// Database utilities - FIXED VERSION with proper sql function
// Uses mock data ONLY - no real database connection attempts

// Create a proper sql tagged template literal function
const createMockSqlFunction = () => {
  return async (strings: TemplateStringsArray, ...values: any[]) => {
    // Combine template strings and values
    const query = strings.reduce((acc, str, i) => {
      return acc + str + (values[i] || '');
    }, '');
    
    console.log('[MOCK DB] Executing query:', query.substring(0, 200));
    
    // Return mock data based on query type
    const queryLower = query.toLowerCase();
    
    // ADMIN DASHBOARD QUERIES
    if (queryLower.includes('businesses') && queryLower.includes('count')) {
      return [{ active_businesses: 124, active_products: 845, pending_orders: 23 }];
    }
    if (queryLower.includes('revenue') || queryLower.includes('sum')) {
      return [{ total_revenue: 125430.50 }];
    }
    
    // CATALOG QUERIES
    if (queryLower.includes('categories')) {
      return [
        { id: 1, name: 'Office Supplies', slug: 'office-supplies' },
        { id: 2, name: 'Electronics', slug: 'electronics' },
        { id: 3, name: 'Furniture', slug: 'furniture' },
        { id: 4, name: 'Stationery', slug: 'stationery' },
        { id: 5, name: 'Cleaning Supplies', slug: 'cleaning-supplies' },
        { id: 6, name: 'Kitchen', slug: 'kitchen' },
        { id: 7, name: 'Safety Equipment', slug: 'safety-equipment' },
        { id: 8, name: 'IT Equipment', slug: 'it-equipment' }
      ];
    }
    
    if (queryLower.includes('products') && queryLower.includes('select')) {
      return [
        { 
          id: 1, 
          name: 'Ergonomic Office Chair', 
          price: 299.99,
          category_name: 'Furniture',
          vendor_name: 'Office Comfort Co.',
          stock_quantity: 45,
          rating: 4.5
        },
        { 
          id: 2, 
          name: 'Wireless Mouse & Keyboard', 
          price: 89.99,
          category_name: 'Electronics',
          vendor_name: 'Tech Gear Inc.',
          stock_quantity: 120,
          rating: 4.2
        },
        { 
          id: 3, 
          name: 'Executive Desk', 
          price: 599.99,
          category_name: 'Furniture',
          vendor_name: 'Office Comfort Co.',
          stock_quantity: 18,
          rating: 4.7
        }
      ];
    }
    
    // GROUP BUYING QUERIES
    if (queryLower.includes('group') || queryLower.includes('bulk')) {
      return [
        {
          id: 1,
          title: 'Bulk Office Chairs Group Buy',
          current_participants: 15,
          target_participants: 25,
          discount_percentage: 30,
          status: 'active'
        }
      ];
    }
    
    // BUSINESS/INVOICE QUERIES
    if (queryLower.includes('business') || queryLower.includes('invoice')) {
      return [
        {
          id: 1,
          business_name: 'Demo Business Inc.',
          business_id: 'BUS-DEMO-001',
          invoice_count: 12
        }
      ];
    }
    
    // Default empty result
    return [];
  };
};

// Export sql as a tagged template literal function
export const sql = createMockSqlFunction();

// Helper functions
export function handleDbError(error: unknown): string {
  console.warn('[MOCK DB] Error suppressed:', error);
  return 'Using mock database data';
}

export function formatResults(results: any): any[] {
  return Array.isArray(results) ? results : [];
}

export async function safeQuery(query: string, params?: any[]): Promise<any[]> {
  try {
    // Convert regular query to template string format
    const result = await sql`${query}`;
    return formatResults(result);
  } catch (error) {
    console.warn('[MOCK DB] Query error:', error);
    return [];
  }
}
