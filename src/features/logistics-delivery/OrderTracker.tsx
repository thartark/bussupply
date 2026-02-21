import React from 'react';

export const OrderTracker: React.FC<{ orderId: string }> = ({ orderId }) => {
  return (
    <div className="order-tracker">
      <h3>Track Order #{orderId}</h3>
      <div className="tracking-timeline">
        {/* Timeline */}
      </div>
    </div>
  );
};
