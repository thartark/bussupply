import React from 'react';

export const RoleBasedAccess: React.FC = () => {
  return (
    <div className="role-access">
      <h3>Role Management</h3>
      <select>
        <option>Owner</option>
        <option>Manager</option>
        <option>Purchaser</option>
        <option>Viewer</option>
      </select>
    </div>
  );
};
