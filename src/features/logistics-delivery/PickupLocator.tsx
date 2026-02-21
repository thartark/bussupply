import React from 'react';

export const PickupLocator: React.FC = () => {
  return (
    <div className="pickup-locator">
      <h3>Find Pickup Points</h3>
      <input type="text" placeholder="Enter zip code" />
      <div className="location-list">
        {/* Nearby pickup locations */}
      </div>
    </div>
  );
};
