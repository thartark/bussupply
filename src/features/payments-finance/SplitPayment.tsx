import React from 'react';

export const SplitPayment: React.FC = () => {
  return (
    <div className="split-payment">
      <h4>Split Payment</h4>
      <div className="cost-centers">
        <label>
          <input type="checkbox" /> Department A (50%)
        </label>
        <label>
          <input type="checkbox" /> Department B (50%)
        </label>
      </div>
    </div>
  );
};
