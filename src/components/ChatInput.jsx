import { useState } from "react";
import { Chatbot } from "supersimpledev";
import dayjs from 'dayjs';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}){
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);

    const saveInput = (event) => {
        setInputText(event.target.value);
    }

    const sendMessage = async() => {
        if(loading) return;
        if(inputText === '') return;

        setChatMessages((chatMessages) => {
            return [
                ...chatMessages,
                {
                    message: inputText,
                    sender: "user",
                    time: dayjs().format('HH:mm'),
                    id: crypto.randomUUID()
                }
            ];
        });

        setInputText('');

        setChatMessages((chatMessages) => {
            return [
                ...chatMessages,
                {
                    message: "Loading...",
                    sender: "chatbot",
                    id: crypto.randomUUID()
                }
            ];
        });

        setLoading(true);
        let response = await Chatbot.getResponseAsync(inputText);
        setLoading(false);

        setChatMessages((chatMessages) => {
            return [
                ...chatMessages.slice(0, chatMessages.length-1),
                {
                    message: response,
                    sender: "chatbot",
                    time: dayjs().format('HH:mm'),
                    id: crypto.randomUUID()
                }
            ];
        });
    }

    const clearMessages = () => {
        setChatMessages([]);
    }

    return (
        <div className="chat-input-container">
            <input 
                placeholder="Send a message to ChatBot" 
                size="50" 
                onChange={saveInput} 
                value={inputText} 
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        sendMessage();
                    } else if(event.key === 'Escape'){
                        setInputText('');
                    }
                }}
                className="chat-input"
            />
            <button onClick={sendMessage} className="send-button">Send</button>
            <button onClick={clearMessages} className="clear-button">Clear</button>
        </div>        
    );
}