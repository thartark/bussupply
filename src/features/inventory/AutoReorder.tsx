import React from 'react';

export const AutoReorder: React.FC = () => {
  return (
    <div className="auto-reorder">
      <h3>Auto-Reorder Settings</h3>
      <label>
        <input type="checkbox" /> Enable auto-reorder
      </label>
      <input type="number" placeholder="Reorder threshold" />
    </div>
  );
};
