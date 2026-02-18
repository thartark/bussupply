// View Group Buys Page
export default function ViewGroupBuysPage() {
  const businessSession = {
    businessId: 'BUS-DEMO-001',
    businessName: 'Demo Business Inc.'
  };

  const myGroupBuys = [
    {
      id: 1,
      title: 'Office Chairs Group Buy',
      status: 'active',
      myContribution: 2,
      totalParticipants: 15,
      target: 25,
      discount: 30,
      estimatedSavings: 180.00,
      endsIn: '15 days'
    },
    {
      id: 2,
      title: 'Laptops Bulk Purchase',
      status: 'active',
      myContribution: 1,
      totalParticipants: 8,
      target: 15,
      discount: 25,
      estimatedSavings: 325.00,
      endsIn: '7 days'
    },
    {
      id: 3,
      title: 'Printers Bundle',
      status: 'completed',
      myContribution: 3,
      totalParticipants: 30,
      target: 20,
      discount: 35,
      actualSavings: 630.00,
      completedDate: '2024-02-15'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Group Buys</h1>
        <p className="text-gray-600 mt-2">Track your group buying participation</p>
        <div className="mt-4 p-4 bg-purple-50 rounded-lg">
          <p className="text-purple-800">
            <strong>Business:</strong> {businessSession.businessName} (ID: {businessSession.businessId})
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {myGroupBuys.map((group) => (
          <div key={group.id} className="border rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{group.title}</h3>
                <div className="flex items-center mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    group.status === 'active' ? 'bg-green-100 text-green-800' :
                    group.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {group.status.charAt(0).toUpperCase() + group.status.slice(1)}
                  </span>
                  <span className="ml-4 text-gray-600">Your contribution: {group.myContribution} units</span>
                </div>
              </div>
              <div className="text-right">
                {group.status === 'active' ? (
                  <div className="text-green-600 font-bold text-lg">{group.discount}% Discount</div>
                ) : (
                  <div className="text-blue-600 font-bold text-lg">Saved: ${group.actualSavings}</div>
                )}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{group.totalParticipants} / {group.target} participants</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    group.status === 'completed' ? 'bg-blue-600' : 'bg-green-600'
                  }`}
                  style={{ width: `${(group.totalParticipants / group.target) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                {group.status === 'active' ? (
                  <>
                    <span className="text-gray-600">Ends in: </span>
                    <span className="font-semibold">{group.endsIn}</span>
                    <span className="ml-4 text-gray-600">Estimated savings: </span>
                    <span className="font-bold text-green-600">${group.estimatedSavings}</span>
                  </>
                ) : (
                  <>
                    <span className="text-gray-600">Completed: </span>
                    <span className="font-semibold">{group.completedDate}</span>
                  </>
                )}
              </div>
              <div>
                {group.status === 'active' ? (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Manage
                  </button>
                ) : (
                  <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                    View Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
