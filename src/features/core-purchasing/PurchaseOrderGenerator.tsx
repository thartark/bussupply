import React from 'react';

export const PurchaseOrderGenerator: React.FC = () => {
  return (
    <div className="po-generator">
      <h3>Generate Purchase Order</h3>
      <div className="po-form">
        <input type="text" placeholder="PO Number" />
        <input type="date" placeholder="Order Date" />
        <input type="date" placeholder="Required By" />
        <button>Generate PO</button>
      </div>
    </div>
  );
};
