import React from 'react';

export const AutoJoin: React.FC = () => {
  return (
    <div className="auto-join">
      <h4>Auto-Join Settings</h4>
      <label>
        <input type="checkbox" /> Auto-join group buys for frequently ordered items
      </label>
    </div>
  );
};
