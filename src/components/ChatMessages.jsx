import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import './ChatMessages.css'
import { Chatbot } from "supersimpledev";

function useAutoScroll(dependencies){
    const containerRef = useRef(null);

    useEffect(() => {
        const containerElement = containerRef.current;
        containerElement.scrollTop = containerElement.scrollHeight;
    }, [dependencies]);

    return containerRef;
}

function ChatMessages({chatMessages}){
  const chatMessagesRef = useAutoScroll(chatMessages);

  return (
    <div className='chat-messages-container' ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            time={chatMessage.time}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;