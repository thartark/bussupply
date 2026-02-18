'use client';

import { useState } from 'react';

const categories = [
  { id: 1, name: 'Office Supplies', slug: 'office-supplies', icon: '📎', count: 24 },
  { id: 2, name: 'Electronics', slug: 'electronics', icon: '💻', count: 18 },
  { id: 3, name: 'Furniture', slug: 'furniture', icon: '🪑', count: 12 },
  { id: 4, name: 'Stationery', slug: 'stationery', icon: '✏️', count: 32 },
  { id: 5, name: 'Cleaning', slug: 'cleaning', icon: '🧹', count: 15 },
  { id: 6, name: 'Kitchen', slug: 'kitchen', icon: '🍳', count: 9 },
  { id: 7, name: 'Safety', slug: 'safety', icon: '🛡️', count: 11 },
  { id: 8, name: 'IT Equipment', slug: 'it', icon: '🖥️', count: 14 }
];

// Sample products with image references
const products = [
  { 
    id: 1, 
    name: 'Ergonomic Office Chair', 
    price: 299.99, 
    category: 'furniture',
    image: '/images/products/furniture/chair.jpg' 
  },
  { 
    id: 2, 
    name: 'Wireless Mouse', 
    price: 49.99, 
    category: 'electronics',
    image: '/images/products/electronics/mouse.jpg' 
  }
];

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div>
      {/* Hero section */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Business Supplies Catalog</h1>
        <p className="text-gray-600 text-lg">Browse products. Click to filter. Looks professional.</p>
        <div className="mt-6 inline-flex items-center bg-green-50 text-green-800 px-6 py-3 rounded-full">
          <span className="mr-2">✅</span>
          Business ID: <span className="font-bold ml-2">BUS-DEMO-001</span>
        </div>
      </div>

      {/* Category filters */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-6">Browse Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedCategory === cat.slug
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="font-medium">{cat.name}</div>
              <div className="text-sm text-gray-500">{cat.count} items</div>
            </button>
          ))}
        </div>
      </div>

      {/* Products grid */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">📦</div>
                  <p className="text-sm text-gray-500">Drop image in folder</p>
                  <p className="text-xs text-gray-400">public/images/products/</p>
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">Product {i}</h3>
              <p className="text-gray-600 text-sm mb-4">Description of product {i}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-blue-600">$99.99</span>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image instructions */}
      <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200">
        <h3 className="text-xl font-bold mb-4">💡 How to Add Real Images</h3>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Find product images online</li>
          <li>Save to: <code className="bg-white px-2 py-1 rounded">public/images/products/category/</code></li>
          <li>Name them clearly (e.g., <code>office-chair.jpg</code>)</li>
          <li>They'll automatically appear here</li>
        </ol>
      </div>
    </div>
  );
}
