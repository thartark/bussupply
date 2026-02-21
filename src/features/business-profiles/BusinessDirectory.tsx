import React from 'react';

export const BusinessDirectory: React.FC = () => {
  return (
    <div className="business-directory">
      <h2>Local Business Directory</h2>
      <input type="text" placeholder="Search businesses..." />
      <div className="directory-list">
        {/* Directory entries */}
      </div>
    </div>
  );
};
