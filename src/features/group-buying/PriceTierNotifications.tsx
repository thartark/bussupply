import React from 'react';

export const PriceTierNotifications: React.FC = () => {
  return (
    <div className="tier-notifications">
      <h4>Price Tier Alerts</h4>
      <div className="alert-settings">
        <label>
          <input type="checkbox" /> Notify when new tier is reached
        </label>
      </div>
    </div>
  );
};
