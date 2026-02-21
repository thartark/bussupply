import React from 'react';

export const DeliveryScheduler: React.FC = () => {
  return (
    <div className="delivery-scheduler">
      <h3>Schedule Delivery</h3>
      <input type="datetime-local" />
      <select>
        <option>Standard Delivery</option>
        <option>Express Delivery</option>
        <option>Same-Day</option>
      </select>
    </div>
  );
};
