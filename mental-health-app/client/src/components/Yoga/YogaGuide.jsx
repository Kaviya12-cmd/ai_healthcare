import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaRedo, FaCheck, FaFire, FaMedal, FaRobot, FaMicrophone } from 'react-icons/fa';
import axios from 'axios';
import YogaChatbot from './YogaChatbot';
import YogaDashboard from './YogaDashboard';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  color: #2d3748;
  font-family: 'Inter', sans-serif;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const StreakBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #fff5f5;
  color: #c53030;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-weight: 700;
  box-shadow: 0 2px 10px rgba(197, 48, 48, 0.1);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #2c5282;
  margin-bottom: 0.5rem;
  font-weight: 700;
`;

const MainCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  overflow: hidden;
  position: relative;
`;

const ProgressContainer = styled.div`
  background: #edf2f7;
  height: 8px;
  width: 100%;
`;

const ProgressBar = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #4299e1 0%, #667eea 100%);
  width: ${props => props.progress}%;
  transition: width 0.3s ease;
`;

const ContentArea = styled.div`
  padding: 2.5rem;
  min-height: 450px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

const AsanaName = styled.h2`
  font-size: 2rem;
  color: #2b6cb0;
  margin-bottom: 0.5rem;
`;

const CategoryTag = styled.span`
  background: #bee3f8;
  color: #2c5282;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  display: inline-block;
`;

const InstructionText = styled(motion.p)`
  font-size: 1.4rem;
  line-height: 1.6;
  color: #4a5568;
  margin-bottom: 2rem;
  font-weight: 500;
  min-height: 100px;
`;

const TimerDisplay = styled.div`
  font-size: 3.5rem;
  font-weight: 800;
  color: ${props => props.active ? '#48bb78' : '#cbd5e0'};
  margin: 1.5rem 0;
  font-variant-numeric: tabular-nums;
`;

const ControlBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const Button = styled.button`
  background: ${props => props.primary ? '#4299e1' : '#edf2f7'};
  color: ${props => props.primary ? 'white' : '#4a5568'};
  border: none;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);

  &:hover {
    transform: translateY(-2px);
    background: ${props => props.primary ? '#3182ce' : '#e2e8f0'};
  }
`;

const ChatbotToggle = styled.button`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #667eea;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  z-index: 100;
`;

const SessionInputArea = styled.div`
  margin-top: 1.5rem;
  width: 100%;
  max-width: 400px;
  display: flex;
  gap: 0.5rem;
`;

const SessionInput = styled.input`
  flex: 1;
  padding: 0.8rem 1.2rem;
  border-radius: 25px;
  border: 1px solid #e2e8f0;
  outline: none;
  &:focus { border-color: #667eea; }
`;

const YogaGuide = () => {
    const [asana, setAsana] = useState(null);
    const [streak, setStreak] = useState(0);
    const [stepIndex, setStepIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [voiceEnabled, setVoiceEnabled] = useState(true);
    const [isHolding, setIsHolding] = useState(false);
    const [timer, setTimer] = useState(0);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [completedToday, setCompletedToday] = useState(false);
    const [error, setError] = useState(null);
    const [view, setView] = useState('dashboard'); // 'dashboard' or 'session'
    const [sessionInput, setSessionInput] = useState("");

    const synthRef = useRef(window.speechSynthesis);
    const recognitionRef = useRef(null);
    const [isListening, setIsListening] = useState(false);

    useEffect(() => {
        fetchTodayAsana();
        setupSpeechRecognition();
        return () => {
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.stop();
                } catch (e) { }
            }
            synthRef.current.cancel();
        };
    }, []);

    const fetchTodayAsana = async () => {
        try {
            setError(null);
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/yoga/today', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.asana) {
                setAsana(res.data.asana);
                setStreak(res.data.streak);
                setCompletedToday(res.data.isCompletedToday);
                // If it's already completed today, stay on dashboard or show badge
            } else {
                setError("No yoga session available for today.");
            }
        } catch (err) {
            console.error("Error fetching asana", err);
            setError("Could not load today's yoga. Please ensure the server is running.");
        }
    };

    const setupSpeechRecognition = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript.toLowerCase();
                console.log("Heard:", transcript);
                handleVoiceCommand(transcript);
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }
    };

    const startListening = () => {
        if (recognitionRef.current && !isListening) {
            try {
                recognitionRef.current.start();
                setIsListening(true);
            } catch (e) { console.error(e); }
        }
    };

    const startSession = (selectedAsana) => {
        setAsana(selectedAsana);
        setStepIndex(0);
        setIsHolding(false);
        setIsPlaying(true);
        setView('session');
    };

    const handleVoiceCommand = (command) => {
        const lower = command.toLowerCase();
        if (lower.includes("done") || lower.includes("yes") || lower.includes("i did") || lower.includes("completed") || lower.includes("next step")) {
            goToNextStep();
        } else if (lower.includes("repeat") || lower.includes("again")) {
            playCurrentStep();
        } else if (isHolding && (lower.includes("done") || lower.includes("yes") || lower.includes("i did"))) {
            finishSession();
        } else if (lower.includes("explain") || lower.includes("tell me more")) {
            speak(asana.explanation || "This pose helps your body flexibility.");
        } else if (command.includes("skip")) {
            goToNextStep();
        }
    };

    const speak = (text, callback) => {
        if (!voiceEnabled) {
            if (callback) callback();
            return;
        }
        synthRef.current.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.onend = () => {
            if (callback) callback();
        };
        synthRef.current.speak(utter);
    };

    const playCurrentStep = () => {
        if (!asana) return;
        const instruction = asana.instructions[stepIndex];
        speak(instruction, () => {
            speak("Did you complete this step?", () => {
                startListening();
            });
        });
    };

    const goToNextStep = () => {
        if (stepIndex < asana.instructions.length - 1) {
            setStepIndex(prev => prev + 1);
        } else {
            setIsHolding(true);
            setTimer(asana.holdDuration || 30);
            speak(`Great. Now hold the pose for ${asana.holdDuration || 30} seconds. I'll count down for you.`);
        }
    };

    // Main control loop
    useEffect(() => {
        if (isPlaying && asana && !isHolding) {
            playCurrentStep();
        }
    }, [stepIndex, isPlaying, asana, isHolding]);

    // Hold Timer logic
    useEffect(() => {
        let interval;
        if (isHolding && timer > 0) {
            interval = setInterval(() => {
                setTimer(prev => {
                    if (prev <= 5 && prev > 0) speak(prev.toString());
                    return prev - 1;
                });
            }, 1000);
        } else if (isHolding && timer === 0) {
            setIsPlaying(false);
            speak("Time is up! Did you complete the pose?");
        }
        return () => clearInterval(interval);
    }, [isHolding, timer]);

    const finishSession = async () => {
        speak("Session complete! You are doing great. Keep up the streak.");
        setIsPlaying(false);
        setCompletedToday(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('/api/yoga/complete', {
                asanaId: asana.asanaId
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStreak(res.data.streak);
        } catch (err) {
            console.error("Error completing asana", err);
        }
    };

    const handleChatAction = (action) => {
        if (action === "next") goToNextStep();
        if (action === "repeat") playCurrentStep();
        if (action === "explain") speak(asana.explanation);
        if (action === "skip") goToNextStep();
    };

    const handleSessionInput = (e) => {
        e.preventDefault();
        if (!sessionInput.trim()) return;
        handleVoiceCommand(sessionInput);
        setSessionInput("");
    };

    if (error) return (
        <Container>
            <div style={{ textAlign: 'center', padding: '3rem', background: '#fff5f5', borderRadius: '20px', border: '1px solid #feb2b2' }}>
                <h2 style={{ color: '#c53030' }}>Oops!</h2>
                <p style={{ color: '#742a2a', margin: '1rem 0' }}>{error}</p>
                <Button primary onClick={fetchTodayAsana} style={{ margin: '0 auto' }}>Retry</Button>
            </div>
        </Container>
    );

    if (view === 'dashboard') {
        return <YogaDashboard onSelectAsana={startSession} currentDay={asana?.dayNumber} />;
    }

    if (!asana) return <Container><Title>Loading your daily yoga...</Title></Container>;

    return (
        <Container>
            <Header>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Button onClick={() => setView('dashboard')}>← Back</Button>
                    <div>
                        <Title>{asana.name} - Day {asana.dayNumber}</Title>
                        <p style={{ color: '#718096', margin: 0 }}>Step {stepIndex + 1} of {asana.instructions.length}</p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <StreakBadge>
                        <FaFire />
                        <span>{streak} Day Streak</span>
                    </StreakBadge>
                    {completedToday && (
                        <StreakBadge style={{ background: '#f0fff4', color: '#2f855a' }}>
                            <FaMedal />
                            <span>Done!</span>
                        </StreakBadge>
                    )}
                </div>
            </Header>

            <AnimatePresence mode='wait'>
                <MainCard
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <ProgressContainer>
                        <ProgressBar progress={((isHolding ? asana.instructions.length : stepIndex) / asana.instructions.length) * 100} />
                    </ProgressContainer>

                    <ContentArea>
                        <CategoryTag>{asana.category} • {asana.difficulty}</CategoryTag>

                        <img
                            src={asana.imageUrl || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"}
                            alt={asana.name}
                            style={{ width: '200px', height: '200px', borderRadius: '20px', objectFit: 'cover', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
                        />

                        <AsanaName>{asana.name}</AsanaName>

                        {isHolding ? (
                            <>
                                <InstructionText>Hold and Breathe deeply...</InstructionText>
                                <TimerDisplay active={true}>{timer}</TimerDisplay>
                            </>
                        ) : (
                            <InstructionText
                                key={stepIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                {asana.instructions[stepIndex]}
                            </InstructionText>
                        )}

                        <ControlBar>
                            <Button onClick={() => { setStepIndex(0); setIsHolding(false); setIsPlaying(false); }}>
                                <FaRedo />
                            </Button>
                            <Button primary onClick={() => setIsPlaying(!isPlaying)}>
                                {isPlaying ? <FaPause /> : <FaPlay />}
                            </Button>
                            <Button onClick={() => setVoiceEnabled(!voiceEnabled)}>
                                {voiceEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
                            </Button>
                            <Button onClick={startListening} active={isListening}>
                                <FaMicrophone color={isListening ? "#f56565" : "inherit"} />
                            </Button>
                        </ControlBar>

                        <form onSubmit={handleSessionInput} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                            <SessionInputArea>
                                <SessionInput
                                    placeholder="Type 'done', 'repeat', etc..."
                                    value={sessionInput}
                                    onChange={(e) => setSessionInput(e.target.value)}
                                />
                                <Button type="submit" primary style={{ width: '45px', height: '45px' }}>
                                    <FaCheck size={14} />
                                </Button>
                            </SessionInputArea>
                        </form>

                        <div style={{ marginTop: '2rem', textAlign: 'left', width: '100%', padding: '1rem', background: '#f8fafc', borderRadius: '10px' }}>
                            <strong style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FaCheck color="#48bb78" /> Benefits:</strong>
                            <p style={{ fontSize: '0.9rem', color: '#4a5568', margin: '0.5rem 0' }}>{asana.benefits.join(" • ")}</p>
                        </div>
                    </ContentArea>
                </MainCard>
            </AnimatePresence>

            <ChatbotToggle onClick={() => setIsChatOpen(!isChatOpen)}>
                <FaRobot />
            </ChatbotToggle>

            <YogaChatbot
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                asana={asana}
                onUserAction={handleChatAction}
            />
        </Container >
    );
};

export default YogaGuide;
