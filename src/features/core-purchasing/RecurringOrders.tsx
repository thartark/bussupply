import React from 'react';

export const RecurringOrders: React.FC = () => {
  return (
    <div className="recurring-orders">
      <h3>Scheduled Orders</h3>
      <div className="schedule-form">
        <input type="text" placeholder="Product" />
        <select>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Quarterly</option>
        </select>
        <button>Schedule Order</button>
      </div>
    </div>
  );
};
