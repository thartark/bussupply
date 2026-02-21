import React from 'react';

export const ResponseTimeTracker: React.FC<{ hours: number }> = ({ hours }) => {
  return (
    <div className="response-time">
      <span>Avg. response: {hours}h</span>
    </div>
  );
};
