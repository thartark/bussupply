// Price Comparison Page
export default function PriceComparisonPage() {
  const businessSession = {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.'
  };

  const comparisonData = [
    {
      product: 'Ergonomic Office Chair',
      vendors: [
        { name: 'Office Comfort Co.', price: 299.99, rating: 4.5, delivery: '2 days' },
        { name: 'Furniture World', price: 319.99, rating: 4.3, delivery: '3 days' },
        { name: 'Business Furnishings', price: 279.99, rating: 4.2, delivery: '5 days' },
        { name: 'Premium Office', price: 349.99, rating: 4.7, delivery: '1 day' }
      ]
    },
    {
      product: 'Wireless Mouse & Keyboard',
      vendors: [
        { name: 'Tech Gear Inc.', price: 89.99, rating: 4.2, delivery: '1 day' },
        { name: 'Electronics Hub', price: 94.99, rating: 4.0, delivery: '2 days' },
        { name: 'Office Tech', price: 79.99, rating: 3.8, delivery: '3 days' }
      ]
    },
    {
      product: 'Coffee Machine',
      vendors: [
        { name: 'Brew Master Inc.', price: 399.99, rating: 4.8, delivery: '2 days' },
        { name: 'Kitchen Pro', price: 429.99, rating: 4.6, delivery: '1 day' },
        { name: 'Office Appliances', price: 379.99, rating: 4.4, delivery: '4 days' }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Price Comparison</h1>
        <p className="text-gray-600 mt-2">Compare prices across different vendors</p>
        <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
          <p className="text-yellow-800">
            <strong>Business:</strong> {businessSession.businessName} (ID: {businessSession.businessId})
          </p>
        </div>
      </div>

      {comparisonData.map((item, index) => (
        <div key={index} className="mb-8 border rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">{item.product}</h2>
          </div>
          <div className="divide-y">
            {item.vendors.map((vendor, vendorIndex) => (
              <div key={vendorIndex} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50">
                <div>
                  <h3 className="font-medium">{vendor.name}</h3>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-sm">{vendor.rating}</span>
                    <span className="mx-2 text-gray-300">•</span>
                    <span className="text-sm text-gray-500">Delivery: {vendor.delivery}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">${vendor.price}</div>
                  <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                    Select Vendor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
