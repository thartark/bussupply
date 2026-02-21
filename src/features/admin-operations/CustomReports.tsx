import React from 'react';

export const CustomReports: React.FC = () => {
  return (
    <div className="custom-reports">
      <h3>Generate Report</h3>
      <select>
        <option>Order History</option>
        <option>Spending Analysis</option>
        <option>Supplier Performance</option>
        <option>Inventory Status</option>
      </select>
      <button>Export CSV</button>
      <button>Export PDF</button>
    </div>
  );
};
