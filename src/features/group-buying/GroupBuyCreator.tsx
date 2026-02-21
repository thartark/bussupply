import React from 'react';

export const GroupBuyCreator: React.FC = () => {
  return (
    <div className="group-buy-creator">
      <h3>Start a Group Buy</h3>
      <form>
        <input type="text" placeholder="Product name" />
        <input type="number" placeholder="Target quantity" />
        <input type="number" placeholder="Target price" />
        <input type="datetime-local" placeholder="End time" />
        <button>Create Group Buy</button>
      </form>
    </div>
  );
};
