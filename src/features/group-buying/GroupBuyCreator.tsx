import React, { useState } from 'react';

export const GroupBuyCreator: React.FC<{ businessId: string }> = ({ businessId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    targetQuantity: '',
    targetPrice: '',
    endTime: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating group buy for business:', businessId, formData);
    // Here you would send to your API
    setIsOpen(false);
    // Reset form
    setFormData({
      productName: '',
      targetQuantity: '',
      targetPrice: '',
      endTime: '',
      description: ''
    });
  };

  return (
    <div className="group-buy-creator">
      {!isOpen ? (
        <button className="create-button" onClick={() => setIsOpen(true)}>
          ➕ Start a New Group Buy
        </button>
      ) : (
        <div className="creator-form">
          <h3>Start a Group Buy for {businessId}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                value={formData.productName}
                onChange={(e) => setFormData({...formData, productName: e.target.value})}
                placeholder="e.g., Commercial Printer Paper"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Target Quantity</label>
                <input
                  type="number"
                  value={formData.targetQuantity}
                  onChange={(e) => setFormData({...formData, targetQuantity: e.target.value})}
                  placeholder="500"
                  required
                />
              </div>

              <div className="form-group">
                <label>Target Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.targetPrice}
                  onChange={(e) => setFormData({...formData, targetPrice: e.target.value})}
                  placeholder="35.99"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>End Date/Time</label>
              <input
                type="datetime-local"
                value={formData.endTime}
                onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Description (optional)</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Add any details about the product..."
                rows={3}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-button">Create Group Buy</button>
              <button type="button" className="cancel-button" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <style jsx>{}</style>
    </div>
  );
};
