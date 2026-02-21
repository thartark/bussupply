import React from 'react';

export const ExpenseCategorizer: React.FC = () => {
  return (
    <div className="expense-categorizer">
      <select>
        <option>Select category...</option>
        <option>Office Supplies</option>
        <option>Equipment</option>
        <option>Services</option>
        <option>Raw Materials</option>
      </select>
    </div>
  );
};
