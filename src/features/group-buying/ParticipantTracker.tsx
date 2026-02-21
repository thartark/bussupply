import React from 'react';

export const ParticipantTracker: React.FC<{ current: number; target: number }> = ({ current, target }) => {
  const percentage = (current / target) * 100;
  
  return (
    <div className="participant-tracker">
      <div className="progress-bar">
        <div className="progress" style={{ width:  }}></div>
      </div>
      <p>{current} of {target} participants needed</p>
    </div>
  );
};
