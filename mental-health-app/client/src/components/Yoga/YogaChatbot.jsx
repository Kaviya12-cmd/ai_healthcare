import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMicrophone, FaPaperPlane, FaTimes, FaRobot, FaUser, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

const ChatContainer = styled(motion.div)`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 350px;
  height: 500px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 1000;
  border: 1px solid #e2e8f0;

  @media (max-width: 768px) {
    width: 90%;
    right: 5%;
    bottom: 1rem;
    height: 400px;
  }
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MessageList = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  background: #f7fafc;
`;

const MessageBubble = styled(motion.div)`
  max-width: 80%;
  padding: 0.8rem 1rem;
  border-radius: 15px;
  font-size: 0.9rem;
  line-height: 1.4;
  position: relative;
  
  ${props => props.isBot ? `
    align-self: flex-start;
    background: white;
    color: #2d3748;
    border-bottom-left-radius: 2px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  ` : `
    align-self: flex-end;
    background: #4299e1;
    color: white;
    border-bottom-right-radius: 2px;
  `}
`;

const InputArea = styled.div`
  padding: 1rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  gap: 0.5rem;
  background: white;
`;

const Input = styled.input`
  flex: 1;
  border: 1px solid #e2e8f0;
  padding: 0.6rem 1rem;
  border-radius: 20px;
  outline: none;
  font-size: 0.9rem;
  
  &:focus {
    border-color: #4299e1;
  }
`;

const IconButton = styled.button`
  background: ${props => props.active ? '#f56565' : '#edf2f7'};
  color: ${props => props.active ? 'white' : '#4a5568'};
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.active ? '#e53e3e' : '#e2e8f0'};
  }
`;

const YogaChatbot = ({ isOpen, onClose, onUserAction, sessionState, asana }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Namaste! I'm your Yoga Assistant. How can I help you today?", isBot: true }
    ]);
    const [inputText, setInputText] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [voiceResponse, setVoiceResponse] = useState(false);
    const scrollRef = useRef();
    const synthRef = useRef(window.speechSynthesis);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (text) => {
        if (!text.trim()) return;

        const newUserMsg = { id: Date.now(), text, isBot: false };
        setMessages(prev => [...prev, newUserMsg]);
        setInputText("");

        // Process response
        processBotResponse(text.toLowerCase());
    };

    const processBotResponse = (input) => {
        let response = "";

        if (input.includes("done") || input.includes("yes") || input.includes("i did") || input.includes("completed") || input.includes("next step") || input.includes("move on")) {
            response = "Great job! Moving to the next step.";
            onUserAction("next");
        } else if (input.includes("repeat")) {
            response = "Sure, repeating the current instruction.";
            onUserAction("repeat");
        } else if (input.includes("explain")) {
            response = asana?.explanation || "This pose helps improve alignment and focus.";
            onUserAction("explain");
        } else if (input.includes("skip")) {
            response = "Skipping this step.";
            onUserAction("skip");
        } else if (input.includes("benefit")) {
            response = `The benefits of ${asana?.name} include: ` + (asana?.benefits?.join(", ") || "better flexibility and peace of mind.");
        } else if (input.includes("easy") || input.includes("variation") || input.includes("hard")) {
            response = `If ${asana?.name} feels too difficult, try a simplified version. Keep your movements gentle, focus on your alignment rather than depth, and breathe deeply. Consistency is more important than perfect form!`;
        } else if (input.includes("balance")) {
            response = "Balance takes time! Try fixing your gaze on a single unmoving point (a Drishti) and keep your core slightly engaged. You can also use a wall or chair for support until you feel steady.";
        } else if (input.includes("hello") || input.includes("hi")) {
            response = "Namaste! I'm here to guide you. Would you like to know more about today's asana or need help with the steps?";
        } else {
            const motivations = [
                "You're doing great! Keep focusing on your breath.",
                "Remember, every bit of practice counts towards your wellness.",
                "Yoga is a journey, not a destination. Enjoy the process!",
                "Take it one breath at a time. I'm right here with you."
            ];
            response = motivations[Math.floor(Math.random() * motivations.length)] + " You can say 'Done', 'Repeat', or ask for 'Benefits'.";
        }

        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now(), text: response, isBot: true }]);
            if (voiceResponse) {
                speak(response);
            }
        }, 600);
    };

    const speak = (text) => {
        synthRef.current.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        synthRef.current.speak(utter);
    };

    const toggleListening = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Speech recognition not supported in this browser.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        if (isListening) {
            setIsListening(false);
            return;
        }

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            handleSend(transcript);
        };

        recognition.start();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <ChatContainer
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                >
                    <ChatHeader>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FaRobot />
                            <strong>Yoga Assistant</strong>
                        </div>
                        <div style={{ display: 'flex', gap: '5px' }}>
                            <IconButton onClick={() => setVoiceResponse(!voiceResponse)} style={{ background: 'transparent', color: 'white' }}>
                                {voiceResponse ? <FaVolumeUp /> : <FaVolumeMute />}
                            </IconButton>
                            <IconButton onClick={onClose} style={{ background: 'transparent', color: 'white' }}>
                                <FaTimes />
                            </IconButton>
                        </div>
                    </ChatHeader>

                    <MessageList ref={scrollRef}>
                        {messages.map(msg => (
                            <MessageBubble
                                key={msg.id}
                                isBot={msg.isBot}
                                initial={{ opacity: 0, x: msg.isBot ? -10 : 10 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                {msg.text}
                            </MessageBubble>
                        ))}
                    </MessageList>

                    <InputArea>
                        <IconButton active={isListening} onClick={toggleListening}>
                            <FaMicrophone />
                        </IconButton>
                        <Input
                            placeholder="Type your response..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend(inputText)}
                        />
                        <IconButton onClick={() => handleSend(inputText)} style={{ background: '#4299e1', color: 'white' }}>
                            <FaPaperPlane />
                        </IconButton>
                    </InputArea>
                </ChatContainer>
            )}
        </AnimatePresence>
    );
};

export default YogaChatbot;
