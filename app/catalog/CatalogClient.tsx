'use client';

import { useState, useEffect } from 'react';

// Mock products data
const allProducts = [
  {
    id: 1,
    name: 'Ergonomic Office Chair',
    description: 'Comfortable chair with lumbar support',
    price: 299.99,
    category_id: 3,
    category_name: 'Furniture',
    vendor_name: 'Office Comfort Co.',
    stock_quantity: 45,
    rating: 4.5
  },
  {
    id: 2,
    name: 'Wireless Mouse & Keyboard Combo',
    description: 'Premium wireless peripheral set',
    price: 89.99,
    category_id: 2,
    category_name: 'Electronics',
    vendor_name: 'Tech Gear Inc.',
    stock_quantity: 120,
    rating: 4.2
  },
  {
    id: 3,
    name: 'Executive Desk',
    description: 'Large executive desk with storage',
    price: 599.99,
    category_id: 3,
    category_name: 'Furniture',
    vendor_name: 'Office Comfort Co.',
    stock_quantity: 18,
    rating: 4.7
  },
  {
    id: 4,
    name: 'Premium Notebook Set',
    description: 'Set of 5 high-quality notebooks',
    price: 24.99,
    category_id: 4,
    category_name: 'Stationery',
    vendor_name: 'Paper Works Ltd.',
    stock_quantity: 300,
    rating: 4.3
  },
  {
    id: 5,
    name: 'Coffee Machine',
    description: 'Commercial grade coffee machine',
    price: 399.99,
    category_id: 6,
    category_name: 'Kitchen',
    vendor_name: 'Brew Master Inc.',
    stock_quantity: 22,
    rating: 4.8
  },
  {
    id: 6,
    name: 'Laptop Stand',
    description: 'Adjustable laptop stand for ergonomic working',
    price: 49.99,
    category_id: 2,
    category_name: 'Electronics',
    vendor_name: 'Tech Gear Inc.',
    stock_quantity: 85,
    rating: 4.4
  },
  {
    id: 7,
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness',
    price: 34.99,
    category_id: 1,
    category_name: 'Office Supplies',
    vendor_name: 'Office Comfort Co.',
    stock_quantity: 150,
    rating: 4.1
  },
  {
    id: 8,
    name: 'File Cabinet',
    description: '2-drawer file cabinet with lock',
    price: 129.99,
    category_id: 3,
    category_name: 'Furniture',
    vendor_name: 'Furniture World',
    stock_quantity: 30,
    rating: 4.3
  }
];

const categories = [
  { id: 1, name: 'Office Supplies', slug: 'office-supplies' },
  { id: 2, name: 'Electronics', slug: 'electronics' },
  { id: 3, name: 'Furniture', slug: 'furniture' },
  { id: 4, name: 'Stationery', slug: 'stationery' },
  { id: 5, name: 'Cleaning Supplies', slug: 'cleaning-supplies' },
  { id: 6, name: 'Kitchen', slug: 'kitchen' },
  { id: 7, name: 'Safety Equipment', slug: 'safety-equipment' },
  { id: 8, name: 'IT Equipment', slug: 'it-equipment' }
];

interface CatalogClientProps {
  businessId: string;
  businessName: string;
}

export default function CatalogClient({ businessId, businessName }: CatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on category and search
  useEffect(() => {
    let result = allProducts;
    
    // Filter by category
    if (selectedCategory) {
      const category = categories.find(cat => cat.name === selectedCategory);
      if (category) {
        result = result.filter(product => product.category_name === selectedCategory);
      }
    }
    
    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.vendor_name.toLowerCase().includes(query)
      );
    }
    
    setFilteredProducts(result);
  }, [selectedCategory, searchQuery]);

  const handleCategoryClick = (categoryName: string) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory(null); // Deselect if same category clicked
    } else {
      setSelectedCategory(categoryName);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Business Supplies Catalog</h1>
        <p className="text-gray-600 mt-2">Browse our wide selection of business products</p>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-blue-800">
            <strong>Business:</strong> {businessName} (ID: {businessId})
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute right-3 top-3">
            🔍
          </div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Categories</h2>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === null 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button 
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category.name 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {/* Active filter indicator */}
        {selectedCategory && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-flex items-center">
            <span className="text-blue-700">
              Showing: <strong>{selectedCategory}</strong>
            </span>
            <button 
              onClick={() => setSelectedCategory(null)}
              className="ml-3 text-sm text-blue-600 hover:text-blue-800"
            >
              ✕ Clear filter
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing <span className="font-semibold">{filteredProducts.length}</span> products
          {selectedCategory && ` in ${selectedCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </p>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">😕</div>
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-gray-600">Try a different category or search term</p>
          <button 
            onClick={() => { setSelectedCategory(null); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    {product.category_name === 'Furniture' && '🪑'}
                    {product.category_name === 'Electronics' && '💻'}
                    {product.category_name === 'Office Supplies' && '📎'}
                    {product.category_name === 'Stationery' && '📓'}
                    {product.category_name === 'Kitchen' && '☕'}
                    {product.category_name === 'Cleaning Supplies' && '🧹'}
                    {!['Furniture', 'Electronics', 'Office Supplies', 'Stationery', 'Kitchen', 'Cleaning Supplies'].includes(product.category_name) && '📦'}
                  </div>
                  <span className="text-sm text-gray-600">Product Image</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <span className="text-blue-600 font-bold">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {product.category_name}
                  </span>
                  <span className="text-sm text-gray-500 truncate ml-2" title={product.vendor_name}>
                    By: {product.vendor_name}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-sm">{product.rating}</span>
                    <span className="mx-2 text-gray-300">•</span>
                    <span className="text-sm text-gray-500">{product.stock_quantity} in stock</span>
                  </div>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
