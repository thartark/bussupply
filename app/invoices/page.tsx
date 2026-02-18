// Fixed Invoices Page - Includes business ID
export default function InvoicesPage() {
  // Mock business session
  const businessSession = {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.',
    plan: 'premium'
  };

  const mockInvoices = [
    { id: 1, invoice_number: 'INV-2024-001', date: '2024-01-15', amount: 1250.00, status: 'paid', vendor: 'Office Supplies Co.' },
    { id: 2, invoice_number: 'INV-2024-002', date: '2024-02-01', amount: 890.50, status: 'pending', vendor: 'Tech Gear Inc.' },
    { id: 3, invoice_number: 'INV-2024-003', date: '2024-02-15', amount: 2450.75, status: 'paid', vendor: 'Furniture World' },
    { id: 4, invoice_number: 'INV-2024-004', date: '2024-03-01', amount: 560.25, status: 'overdue', vendor: 'Paper Works Ltd.' },
    { id: 5, invoice_number: 'INV-2024-005', date: '2024-03-15', amount: 1780.00, status: 'pending', vendor: 'Brew Master Inc.' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Business Invoices</h1>
        <div className="mt-4 p-4 bg-green-50 rounded-lg">
          <p className="text-green-800">
            <strong>Business:</strong> {businessSession.businessName} 
            <span className="ml-4"><strong>ID:</strong> {businessSession.businessId}</span>
            <span className="ml-4"><strong>Plan:</strong> {businessSession.plan}</span>
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice #</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockInvoices.map((invoice) => (
              <tr key={invoice.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{invoice.invoice_number}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.vendor}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${invoice.amount.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    invoice.status === 'paid' ? 'bg-green-100 text-green-800' :
                    invoice.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {invoice.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button className="text-blue-600 hover:text-blue-900 mr-4">View</button>
                  <button className="text-green-600 hover:text-green-900">Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
