// Wide Selection Page
export default function WideSelectionPage() {
  const businessSession = {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.'
  };

  const categories = [
    { name: 'Office Furniture', count: 45, icon: '🪑' },
    { name: 'Electronics', count: 89, icon: '💻' },
    { name: 'Office Supplies', count: 156, icon: '📎' },
    { name: 'Cleaning Supplies', count: 34, icon: '🧹' },
    { name: 'Kitchen Equipment', count: 23, icon: '☕' },
    { name: 'Safety Equipment', count: 28, icon: '🛡️' },
    { name: 'IT Equipment', count: 42, icon: '🖥️' },
    { name: 'Printing Supplies', count: 67, icon: '🖨️' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Wide Selection of Business Products</h1>
        <p className="text-gray-600 mt-2">Browse our extensive catalog of business essentials</p>
        <div className="mt-4 p-4 bg-green-50 rounded-lg">
          <p className="text-green-800">
            <strong>Business:</strong> {businessSession.businessName} (ID: {businessSession.businessId})
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {categories.map((category, index) => (
          <div key={index} className="border rounded-lg p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">{category.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
            <p className="text-gray-600">{category.count} products</p>
            <button className="mt-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 text-sm">
              Browse
            </button>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Why Choose Our Platform?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">✅ Business-Focused</h3>
            <p className="text-gray-600">Products specifically curated for business needs</p>
          </div>
          <div className="bg-white p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">💰 Bulk Discounts</h3>
            <p className="text-gray-600">Special pricing for business purchases</p>
          </div>
          <div className="bg-white p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🚚 Fast Delivery</h3>
            <p className="text-gray-600">Reliable shipping for business operations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
