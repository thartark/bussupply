import React from 'react';

export const BarcodeScanner: React.FC = () => {
  return (
    <div className="barcode-scanner">
      <h3>Scan Barcode/QR</h3>
      <button>Start Scanner</button>
      <div className="scanner-view">
        {/* Scanner view */}
      </div>
    </div>
  );
};
