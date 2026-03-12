import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaSync, FaMusic } from 'react-icons/fa';

const BackgroundMusic = () => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.3); // 30% default for soft background
    const [isMuted, setIsMuted] = useState(false);
    const [isLooping, setIsLooping] = useState(true);

    // CALM WELLNESS BGM - Soft Piano Ambient
    const audioSource = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3";

    useEffect(() => {
        // Load preferences
        const savedMute = localStorage.getItem('bgm_muted') === 'true';
        const savedVolume = localStorage.getItem('bgm_volume');

        if (savedMute) {
            setIsMuted(true);
            if (audioRef.current) audioRef.current.muted = true;
        }
        if (savedVolume) {
            const vol = parseFloat(savedVolume);
            setVolume(vol);
            if (audioRef.current) audioRef.current.volume = vol;
        } else {
            if (audioRef.current) audioRef.current.volume = 0.3;
        }

        const handleAutoplay = () => {
            if (audioRef.current) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(() => {
                        console.log("Autoplay blocked. Waiting for interaction.");
                    });
            }
        };

        // Try on mount
        handleAutoplay();

        // Browser policy workaround: play on first click anywhere
        const enableAudio = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(e => console.error("Play failed", e));
            }
            window.removeEventListener('click', enableAudio);
        };
        window.addEventListener('click', enableAudio);

        return () => window.removeEventListener('click', enableAudio);
    }, []);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const toggleMute = () => {
        const newMute = !isMuted;
        setIsMuted(newMute);
        audioRef.current.muted = newMute;
        localStorage.setItem('bgm_muted', newMute);
    };

    const handleVolumeChange = (e) => {
        const newVol = parseFloat(e.target.value);
        setVolume(newVol);
        audioRef.current.volume = newVol;
        localStorage.setItem('bgm_volume', newVol);
        if (newVol > 0 && isMuted) {
            setIsMuted(false);
            audioRef.current.muted = false;
        }
    };

    const toggleLoop = () => {
        setIsLooping(!isLooping);
        if (audioRef.current) audioRef.current.loop = !isLooping;
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '120px', // Positioned next to Chatbot (which is usually at 30/40px right)
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            fontFamily: '"Outfit", sans-serif'
        }}>
            <audio
                ref={audioRef}
                src={audioSource}
                loop={isLooping}
                preload="auto"
            />

            <div style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(20px)',
                padding: '10px 20px',
                borderRadius: '50px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                border: '1px solid rgba(255,255,255,0.4)',
                transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}>
                {/* Visual Indicator */}
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: isPlaying ? 'var(--primary-color)' : '#E2E8F0',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    transition: '0.3s'
                }}>
                    <FaMusic size={14} className={isPlaying ? "music-pulse" : ""} />
                </div>

                {/* Main Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button
                        onClick={togglePlay}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#4A5568',
                            display: 'flex',
                            fontSize: '1.1rem',
                            transition: '0.2s'
                        }}
                    >
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                            onClick={toggleMute}
                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#4A5568', display: 'flex' }}
                        >
                            {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={isMuted ? 0 : volume}
                            onChange={handleVolumeChange}
                            style={{
                                width: '70px',
                                cursor: 'pointer',
                                accentColor: 'var(--primary-color)',
                                height: '4px',
                                borderRadius: '2px',
                                appearance: 'none',
                                background: '#E2E8F0'
                            }}
                        />
                    </div>

                    <button
                        onClick={toggleLoop}
                        title="Toggle Loop"
                        style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: isLooping ? 'var(--primary-color)' : '#CBD5E0',
                            display: 'flex',
                            transition: '0.3s'
                        }}
                    >
                        <FaSync size={14} />
                    </button>
                </div>
            </div>

            <style>{`
                .music-pulse {
                    animation: m-pulse 2s infinite ease-in-out;
                }
                @keyframes m-pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                }
                input[type="range"]::-webkit-slider-thumb {
                    appearance: none;
                    width: 12px;
                    height: 12px;
                    background: var(--primary-color);
                    border-radius: 50%;
                    cursor: pointer;
                    box-shadow: 0 0 5px rgba(0,0,0,0.1);
                }
            `}</style>
        </div>
    );
};

export default BackgroundMusic;
