import ChatbotProfile from '../assets/ChatbotProfile.jpg';
import UserProfile from '../assets/UserProfile.jpg';
import LoadingSpinner from '../assets/loading-spinner.gif';
import './ChatMessage.css'

export function ChatMessage({message, sender, time}){
    return (
        <div 
            className={sender === 'user' ? "chat-message-user" : 'chat-message-bot'}
        >
            {sender === 'chatbot' && 
                <img src = {ChatbotProfile} className='chat-message-profile'/>
            }
            <div className="chat-message-text">
                {message === "Loading..." ? <img 
                    src={LoadingSpinner}
                    width="40"
                    height="40"
                /> : message}
                <div className='chat-message-time'>
                    {time}
                </div>
            </div>
            {sender === 'user' && 
                <img src = {UserProfile} className="chat-message-profile"/>
            }
        </div>
    );
}