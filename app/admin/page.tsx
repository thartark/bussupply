'use client';

import { useState, useEffect } from 'react';

// Mock admin data
const mockStats = {
  active_businesses: 124,
  active_products: 845,
  pending_orders: 23,
  total_revenue: 125430.50,
  group_buys_active: 15,
  group_buys_completed: 42
};

const recentBusinesses = [
  { id: 'BUS-001', name: 'Tech Startup Inc.', join_date: '2024-01-15', plan: 'premium', status: 'active' },
  { id: 'BUS-002', name: 'Marketing Agency Ltd.', join_date: '2024-01-20', plan: 'basic', status: 'active' },
  { id: 'BUS-003', name: 'Consulting Group', join_date: '2024-01-25', plan: 'premium', status: 'pending' },
  { id: 'BUS-004', name: 'Retail Store Chain', join_date: '2024-01-28', plan: 'enterprise', status: 'active' },
  { id: 'BUS-005', name: 'Manufacturing Co.', join_date: '2024-02-01', plan: 'basic', status: 'suspended' }
];

const recentOrders = [
  { id: 'ORD-001', business: 'Tech Startup Inc.', amount: 1250.00, date: '2024-02-15', status: 'completed' },
  { id: 'ORD-002', business: 'Marketing Agency Ltd.', amount: 450.50, date: '2024-02-16', status: 'processing' },
  { id: 'ORD-003', business: 'Consulting Group', amount: 2899.99, date: '2024-02-16', status: 'pending' },
  { id: 'ORD-004', business: 'Retail Store Chain', amount: 125.75, date: '2024-02-17', status: 'completed' },
  { id: 'ORD-005', business: 'Manufacturing Co.', amount: 3450.00, date: '2024-02-17', status: 'processing' }
];

export default function AdminPage() {
  const [stats, setStats] = useState(mockStats);
  const [timeRange, setTimeRange] = useState('7d');

  // In a real app, you would fetch data here
  useEffect(() => {
    console.log('Admin dashboard loaded');
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage your business marketplace platform</p>
        <div className="mt-4 p-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <p className="text-gray-300">Welcome, Administrator</p>
              <p className="text-2xl font-bold mt-1">Platform Overview</p>
            </div>
            <div className="mt-3 md:mt-0">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Businesses</p>
              <p className="text-3xl font-bold mt-2">{stats.active_businesses}</p>
            </div>
            <div className="text-3xl text-blue-600">🏢</div>
          </div>
          <div className="mt-4 text-sm text-green-600">
            +12% from last month
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Products</p>
              <p className="text-3xl font-bold mt-2">{stats.active_products}</p>
            </div>
            <div className="text-3xl text-green-600">📦</div>
          </div>
          <div className="mt-4 text-sm text-green-600">
            +8% from last month
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-3xl font-bold mt-2">${stats.total_revenue.toLocaleString()}</p>
            </div>
            <div className="text-3xl text-purple-600">💰</div>
          </div>
          <div className="mt-4 text-sm text-green-600">
            +24% from last month
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Orders</p>
              <p className="text-3xl font-bold mt-2">{stats.pending_orders}</p>
            </div>
            <div className="text-3xl text-yellow-600">📋</div>
          </div>
          <div className="mt-4 text-sm text-red-600">
            -3 from yesterday
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Group Buys</p>
              <p className="text-3xl font-bold mt-2">{stats.group_buys_active}</p>
            </div>
            <div className="text-3xl text-indigo-600">🤝</div>
          </div>
          <div className="mt-4 text-sm text-green-600">
            +5 this week
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Completed Group Buys</p>
              <p className="text-3xl font-bold mt-2">{stats.group_buys_completed}</p>
            </div>
            <div className="text-3xl text-green-600">✅</div>
          </div>
          <div className="mt-4 text-sm text-green-600">
            Total savings: $45,230
          </div>
        </div>
      </div>

      {/* Recent Businesses & Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Businesses */}
        <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Recent Businesses</h2>
          </div>
          <div className="divide-y">
            {recentBusinesses.map((business) => (
              <div key={business.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{business.name}</p>
                    <p className="text-sm text-gray-500">ID: {business.id}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      business.status === 'active' ? 'bg-green-100 text-green-800' :
                      business.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {business.status}
                    </span>
                    <p className="text-sm text-gray-500 mt-1">{business.join_date}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center">
                  <span className="text-sm bg-gray-100 px-2 py-1 rounded mr-2">
                    {business.plan}
                  </span>
                  <button className="text-sm text-blue-600 hover:text-blue-800">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t bg-gray-50">
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              View All Businesses →
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Recent Orders</h2>
          </div>
          <div className="divide-y">
            {recentOrders.map((order) => (
              <div key={order.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.business}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${order.amount.toFixed(2)}</p>
                    <div className="flex items-center justify-end mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                        order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-sm text-gray-500">{order.date}</span>
                  <button className="text-sm text-blue-600 hover:text-blue-800">
                    Manage Order →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t bg-gray-50">
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              View All Orders →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">➕</div>
            <p className="font-medium">Add Product</p>
          </button>
          <button className="bg-white border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">👥</div>
            <p className="font-medium">Manage Users</p>
          </button>
          <button className="bg-white border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">📊</div>
            <p className="font-medium">View Reports</p>
          </button>
          <button className="bg-white border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
            <div className="text-2xl mb-2">⚙️</div>
            <p className="font-medium">Settings</p>
          </button>
        </div>
      </div>
    </div>
  );
}
