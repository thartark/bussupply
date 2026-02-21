import React from 'react';

export const QuickReorder: React.FC = () => {
  return (
    <div className="quick-reorder">
      <h3>Quick Reorder</h3>
      <select>
        <option>Select from past orders...</option>
      </select>
      <button>Reorder Selected Items</button>
    </div>
  );
};
