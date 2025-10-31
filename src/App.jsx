import { useState, useEffect } from 'react';
import { Chatbot } from 'supersimpledev';
import './App.css';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';

function App(){
    const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);

    useEffect(() => {
        Chatbot.addResponses({
            "Hi": "Hi there, how can I help you?",
            "Bye": "Bye, take care and reach out for any assistance!",
        });
    }, []);

    useEffect(() => {
        localStorage.setItem('messages', JSON.stringify(chatMessages));
    }, [chatMessages]);

    return (
        <div className="app-container">
            {chatMessages.length === 0 && 
                <p className="chat-text-intro">Welcome! Start conversation by sending a message</p>
            }
            <ChatMessages chatMessages={chatMessages}/>
            <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages}/>
        </div>
    );
}

export default App
