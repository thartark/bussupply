import React from 'react';

export const SupplierRatings: React.FC<{ rating: number; reviews: number }> = ({ rating, reviews }) => {
  return (
    <div className="supplier-ratings">
      <div className="stars">
        {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      </div>
      <span>{rating} ({reviews} reviews)</span>
    </div>
  );
};
