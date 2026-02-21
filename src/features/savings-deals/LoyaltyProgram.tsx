import React from 'react';

export const LoyaltyProgram: React.FC = () => {
  return (
    <div className="loyalty-program">
      <h3>Loyalty Points</h3>
      <div className="points-display">
        <span className="points">1,250 points</span>
        <progress value="1250" max="5000"></progress>
      </div>
    </div>
  );
};
