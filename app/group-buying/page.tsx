'use client';

// This page NEVER asks for business ID - it already has it
export default function GroupBuyingPage() {
  // Hardcoded - no API calls, no dependencies
  const business = {
    id: 'BUS-DEMO-001',
    name: 'Demo Business Inc.',
    plan: 'premium'
  };

  const groupBuys = [
    { id: 1, title: 'Office Chairs Bulk Buy', discount: '30%', participants: '15/25' },
    { id: 2, title: 'Laptops Group Purchase', discount: '25%', participants: '8/15' },
    { id: 3, title: 'Desks Mega Deal', discount: '35%', participants: '22/30' }
  ];

  return (
    <div className="p-6">
      {/* Business Banner - ALWAYS VISIBLE */}
      <div className="mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl">
        <div className="flex items-center">
          <div className="text-4xl mr-4">🏢</div>
          <div>
            <h1 className="text-3xl font-bold">Welcome, {business.name}!</h1>
            <p className="text-blue-100">Business ID: {business.id} | Plan: {business.plan}</p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Active Group Buys</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {groupBuys.map(group => (
          <div key={group.id} className="border rounded-xl p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-3">{group.title}</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Discount:</span>
                <span className="text-green-600 font-bold text-xl">{group.discount} OFF</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Participants:</span>
                <span className="font-medium">{group.participants}</span>
              </div>
              <button className="w-full mt-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:opacity-90 transition">
                JOIN GROUP BUY
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Stats at bottom */}
      <div className="mt-12 p-6 bg-gray-50 rounded-xl">
        <h3 className="font-bold text-lg mb-4">Your Business Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">💰</div>
            <p className="font-bold">$12,450</p>
            <p className="text-sm text-gray-600">Total Saved</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">🤝</div>
            <p className="font-bold">8</p>
            <p className="text-sm text-gray-600">Groups Joined</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">⭐</div>
            <p className="font-bold">Premium</p>
            <p className="text-sm text-gray-600">Account Tier</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">🚀</div>
            <p className="font-bold">Active</p>
            <p className="text-sm text-gray-600">Status</p>
          </div>
        </div>
      </div>
    </div>
  );
}
