import React from 'react';

export const CashbackTracker: React.FC = () => {
  return (
    <div className="cashback-tracker">
      <h3>Cashback Earned</h3>
      <span className="cashback-amount">5.20</span>
      <button>Redeem</button>
    </div>
  );
};
