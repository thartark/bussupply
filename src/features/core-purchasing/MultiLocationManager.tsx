import React from 'react';

export const MultiLocationManager: React.FC = () => {
  return (
    <div className="multi-location">
      <h3>Multi-Location Management</h3>
      <div className="location-selector">
        <select multiple>
          <option>Main Office</option>
          <option>Warehouse A</option>
          <option>Retail Store</option>
        </select>
      </div>
    </div>
  );
};
