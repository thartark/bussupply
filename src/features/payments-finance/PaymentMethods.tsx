import React from 'react';

export const PaymentMethods: React.FC = () => {
  return (
    <div className="payment-methods">
      <h2>Payment Methods</h2>
      <div className="method-list">
        <button>Add Credit Card</button>
        <button>Add Bank Account (ACH)</button>
        <button>Wire Transfer</button>
      </div>
    </div>
  );
};
