import React from 'react';

export const TaxExemptManager: React.FC = () => {
  return (
    <div className="tax-exempt">
      <h3>Tax-Exempt Status</h3>
      <div className="tax-status">
        <label>
          <input type="checkbox" /> Apply tax-exempt status
        </label>
        <input type="text" placeholder="Tax Exemption Certificate #" />
      </div>
    </div>
  );
};
