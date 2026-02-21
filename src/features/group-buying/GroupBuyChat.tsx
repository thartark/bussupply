import React from 'react';

export const GroupBuyChat: React.FC = () => {
  return (
    <div className="group-chat">
      <div className="chat-messages">
        {/* Messages will appear here */}
      </div>
      <input type="text" placeholder="Type your message..." />
      <button>Send</button>
    </div>
  );
};
