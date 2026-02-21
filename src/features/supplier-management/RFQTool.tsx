import React from 'react';

export const RFQTool: React.FC = () => {
  return (
    <div className="rfq-tool">
      <h3>Request for Quote</h3>
      <form>
        <input type="text" placeholder="Product/Service" />
        <input type="number" placeholder="Quantity" />
        <textarea placeholder="Additional requirements..."></textarea>
        <button>Send RFQ</button>
      </form>
    </div>
  );
};
