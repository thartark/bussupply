import React from 'react';

export const NeighborhoodPools: React.FC = () => {
  return (
    <div className="neighborhood-pools">
      <h3>Neighborhood Buying Pools</h3>
      <select>
        <option>Downtown Business District</option>
        <option>Industrial Park</option>
        <option>Tech Corridor</option>
      </select>
    </div>
  );
};
