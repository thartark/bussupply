import React from 'react';

interface BulkTier {
  quantity: number;
  price: number;
}

export const BulkPricing: React.FC<{ tiers: BulkTier[] }> = ({ tiers }) => {
  return (
    <div className="bulk-pricing">
      <h3>Volume Pricing</h3>
      <ul>
        {tiers.map((tier, index) => (
          <li key={index}>Buy {tier.quantity}+: ${tier.price} each</li>
        ))}
      </ul>
    </div>
  );
};
