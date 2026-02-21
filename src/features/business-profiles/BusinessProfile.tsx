import React from 'react';

export const BusinessProfile: React.FC = () => {
  return (
    <div className="business-profile">
      <h2>Business Profile</h2>
      <div className="profile-form">
        <input type="text" placeholder="Business name" />
        <select>
          <option>Select industry...</option>
          <option>Restaurant</option>
          <option>Retail</option>
          <option>Office</option>
          <option>Healthcare</option>
        </select>
        <input type="text" placeholder="Business address" />
        <input type="text" placeholder="Business size" />
        <button>Save Profile</button>
      </div>
    </div>
  );
};
