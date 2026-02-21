import React from 'react';

export const PaymentTerms: React.FC = () => {
  return (
    <div className="payment-terms">
      <h3>Payment Terms</h3>
      <select>
        <option>Net 30</option>
        <option>Net 60</option>
        <option>Net 90</option>
      </select>
    </div>
  );
};
