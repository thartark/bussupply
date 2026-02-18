// Product database with images
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  categorySlug: string;
  vendor: string;
  stock: number;
  rating: number;
  image: string;
  features: string[];
}

export const products: Product[] = [
  // OFFICE SUPPLIES
  {
    id: 1,
    name: 'Executive Desk Organizer',
    description: 'Premium desk organizer with multiple compartments for office supplies',
    price: 49.99,
    category: 'Office Supplies',
    categorySlug: 'office-supplies',
    vendor: 'Office Works Co.',
    stock: 125,
    rating: 4.7,
    image: '/images/products/desk-organizer.jpg',
    features: ['Wood finish', '6 compartments', 'Cable management']
  },
  {
    id: 2,
    name: 'Professional Stapler Set',
    description: 'Heavy-duty stapler with staple remover and 5000 staples',
    price: 24.99,
    category: 'Office Supplies',
    categorySlug: 'office-supplies',
    vendor: 'Stationery Pro',
    stock: 300,
    rating: 4.4,
    image: '/images/products/stapler-set.jpg',
    features: ['Heavy duty', 'Includes staples', '5-year warranty']
  },

  // ELECTRONICS
  {
    id: 3,
    name: 'Wireless Keyboard & Mouse',
    description: 'Ergonomic wireless keyboard and mouse combo for office use',
    price: 89.99,
    category: 'Electronics',
    categorySlug: 'electronics',
    vendor: 'Tech Gear Inc.',
    stock: 85,
    rating: 4.6,
    image: '/images/products/keyboard-mouse.jpg',
    features: ['Wireless', 'Long battery', 'Silent keys']
  },
  {
    id: 4,
    name: '27" 4K Monitor',
    description: 'Professional 4K monitor with color calibration',
    price: 349.99,
    category: 'Electronics',
    categorySlug: 'electronics',
    vendor: 'Display Masters',
    stock: 42,
    rating: 4.8,
    image: '/images/products/4k-monitor.jpg',
    features: ['4K resolution', 'Color accurate', 'USB-C']
  },

  // FURNITURE
  {
    id: 5,
    name: 'Ergonomic Office Chair',
    description: 'High-back executive chair with lumbar support and adjustable arms',
    price: 299.99,
    category: 'Furniture',
    categorySlug: 'furniture',
    vendor: 'Comfort Seating',
    stock: 35,
    rating: 4.9,
    image: '/images/products/office-chair.jpg',
    features: ['Lumbar support', 'Adjustable', 'Breathable mesh']
  },
  {
    id: 6,
    name: 'Standing Desk',
    description: 'Electric height-adjustable standing desk with memory settings',
    price: 599.99,
    category: 'Furniture',
    categorySlug: 'furniture',
    vendor: 'Modern Workspaces',
    stock: 22,
    rating: 4.7,
    image: '/images/products/standing-desk.jpg',
    features: ['Electric adjustment', 'Memory settings', 'Spacious']
  },

  // STATIONERY
  {
    id: 7,
    name: 'Premium Pen Set',
    description: 'Set of 12 professional rollerball pens in assorted colors',
    price: 29.99,
    category: 'Stationery',
    categorySlug: 'stationery',
    vendor: 'Writing Essentials',
    stock: 200,
    rating: 4.5,
    image: '/images/products/pen-set.jpg',
    features: ['12 pens', 'Smooth writing', 'Professional colors']
  },
  {
    id: 8,
    name: 'Leather Notebook',
    description: 'Genuine leather-bound notebook with premium paper',
    price: 39.99,
    category: 'Stationery',
    categorySlug: 'stationery',
    vendor: 'Paper Craft',
    stock: 150,
    rating: 4.6,
    image: '/images/products/leather-notebook.jpg',
    features: ['Genuine leather', '200 pages', 'Lay-flat design']
  },

  // CLEANING SUPPLIES
  {
    id: 9,
    name: 'Commercial Vacuum Cleaner',
    description: 'Powerful commercial vacuum for office cleaning',
    price: 199.99,
    category: 'Cleaning Supplies',
    categorySlug: 'cleaning-supplies',
    vendor: 'Clean Pro',
    stock: 28,
    rating: 4.4,
    image: '/images/products/vacuum-cleaner.jpg',
    features: ['Commercial grade', 'HEPA filter', 'Quiet operation']
  },
  {
    id: 10,
    name: 'Disinfectant Wipes (Pack of 6)',
    description: 'Bulk pack of disinfectant wipes for office hygiene',
    price: 34.99,
    category: 'Cleaning Supplies',
    categorySlug: 'cleaning-supplies',
    vendor: 'Hygiene First',
    stock: 500,
    rating: 4.3,
    image: '/images/products/disinfectant-wipes.jpg',
    features: ['6 packs', 'Kills 99.9% germs', 'Fresh scent']
  },

  // KITCHEN
  {
    id: 11,
    name: 'Commercial Coffee Machine',
    description: '12-cup programmable coffee maker for office use',
    price: 129.99,
    category: 'Kitchen',
    categorySlug: 'kitchen',
    vendor: 'Brew Master',
    stock: 45,
    rating: 4.7,
    image: '/images/products/coffee-machine.jpg',
    features: ['12 cups', 'Programmable', 'Auto-shutoff']
  },
  {
    id: 12,
    name: 'Office Microwave',
    description: 'Compact microwave oven for office kitchen',
    price: 89.99,
    category: 'Kitchen',
    categorySlug: 'kitchen',
    vendor: 'Kitchen Pro',
    stock: 60,
    rating: 4.5,
    image: '/images/products/microwave.jpg',
    features: ['Compact', 'Easy clean', 'Multiple settings']
  },

  // SAFETY EQUIPMENT
  {
    id: 13,
    name: 'Fire Extinguisher',
    description: 'Commercial fire extinguisher for office safety',
    price: 49.99,
    category: 'Safety Equipment',
    categorySlug: 'safety-equipment',
    vendor: 'Safety First',
    stock: 75,
    rating: 4.8,
    image: '/images/products/fire-extinguisher.jpg',
    features: ['UL certified', 'Easy to use', '5-year warranty']
  },
  {
    id: 14,
    name: 'First Aid Kit',
    description: 'Comprehensive first aid kit for workplace injuries',
    price: 39.99,
    category: 'Safety Equipment',
    categorySlug: 'safety-equipment',
    vendor: 'Medical Supplies Co.',
    stock: 120,
    rating: 4.6,
    image: '/images/products/first-aid-kit.jpg',
    features: ['100+ items', 'Wall mountable', 'FDA approved']
  },

  // IT EQUIPMENT
  {
    id: 15,
    name: 'Network Router',
    description: 'High-speed business router with advanced security',
    price: 149.99,
    category: 'IT Equipment',
    categorySlug: 'it-equipment',
    vendor: 'Networking Solutions',
    stock: 55,
    rating: 4.7,
    image: '/images/products/router.jpg',
    features: ['Wi-Fi 6', 'Security features', 'Easy setup']
  },
  {
    id: 16,
    name: 'UPS Battery Backup',
    description: 'Uninterruptible power supply for critical equipment',
    price: 199.99,
    category: 'IT Equipment',
    categorySlug: 'it-equipment',
    vendor: 'Power Systems',
    stock: 40,
    rating: 4.8,
    image: '/images/products/ups-backup.jpg',
    features: ['15 min backup', 'Surge protection', 'LCD display']
  }
];

// Get products by category
export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(product => product.categorySlug === categorySlug);
}

// Get all categories
export function getCategories() {
  const categories = products.reduce((acc, product) => {
    if (!acc.find(cat => cat.slug === product.categorySlug)) {
      acc.push({
        name: product.category,
        slug: product.categorySlug,
        productCount: products.filter(p => p.categorySlug === product.categorySlug).length
      });
    }
    return acc;
  }, [] as {name: string, slug: string, productCount: number}[]);
  
  return categories.sort((a, b) => a.name.localeCompare(b.name));
}

// Search products
export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q) ||
    product.category.toLowerCase().includes(q) ||
    product.vendor.toLowerCase().includes(q)
  );
}
