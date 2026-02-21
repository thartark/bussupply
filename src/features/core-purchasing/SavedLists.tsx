import React from 'react';

export const SavedLists: React.FC = () => {
  return (
    <div className="saved-lists">
      <h3>Saved Shopping Lists</h3>
      <div className="list-container">
        {/* Template lists will appear here */}
      </div>
      <button>Create New Template</button>
    </div>
  );
};
