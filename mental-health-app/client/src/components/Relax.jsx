import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
    FaLightbulb, FaMusic, FaGamepad, FaPlay, FaStar, FaTimes, FaSearch,
    FaPaintBrush, FaEraser, FaTrash, FaSave, FaBrain, FaLeaf, FaWind
} from 'react-icons/fa';

/* ═══════════════════════════════════════════════════════
   RELAX ZONE – MAIN SHELL
═══════════════════════════════════════════════════════ */
const Relax = ({ defaultTab = 'wisdom' }) => {
    const [subTab, setSubTab] = useState(defaultTab);

    const tabs = [
        { id: 'wisdom', icon: <FaLightbulb />, label: 'Wisdom' },
        { id: 'soothing', icon: <FaLeaf />, label: 'Soothing' },
        { id: 'play', icon: <FaGamepad />, label: 'Play' },
    ];

    return (
        <div className="fade-in" style={{ padding: '1rem' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h2 style={{
                    color: 'var(--heading-color)', fontSize: '3rem', fontWeight: '200',
                    letterSpacing: '8px', textTransform: 'uppercase', marginBottom: '0.75rem'
                }}>
                    Relax Zone
                </h2>
                <div style={{
                    width: '60px', height: '2px', background: 'var(--primary-color)',
                    margin: '0 auto 1rem', opacity: 0.5
                }} />
                <p style={{ color: 'var(--sidebar-text)', fontSize: '1rem', letterSpacing: '1px', fontWeight: '300' }}>
                    YOUR SANCTUARY FOR MENTAL CLARITY
                </p>
            </div>

            {/* Tab Nav */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '3.5rem' }}>
                {tabs.map(tab => (
                    <button key={tab.id} onClick={() => setSubTab(tab.id)} style={{
                        background: 'transparent',
                        color: subTab === tab.id ? 'var(--primary-color)' : 'var(--sidebar-text)',
                        border: 'none',
                        borderBottom: `2px solid ${subTab === tab.id ? 'var(--primary-color)' : 'transparent'}`,
                        padding: '12px 8px', display: 'flex', flexDirection: 'column',
                        alignItems: 'center', gap: '8px', transition: 'all 0.3s ease',
                        fontSize: '0.82rem', fontWeight: '700', letterSpacing: '2px',
                        textTransform: 'uppercase', cursor: 'pointer',
                        opacity: subTab === tab.id ? 1 : 0.5,
                    }}>
                        <span style={{ fontSize: '1.4rem' }}>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            <div style={{ minHeight: '600px' }}>
                {subTab === 'wisdom' && <WisdomSection />}
                {subTab === 'soothing' && <SoothingSection />}
                {subTab === 'play' && <PlaySection />}
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════════════
   WISDOM – Flashcards + Affirmations + Daily Quote
═══════════════════════════════════════════════════════ */
const QUOTES = [
    { text: "Small steps are still progress. Keep going.", author: "Anonymous", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80" },
    { text: "You are enough exactly as you are today.", author: "Brené Brown", img: "https://images.unsplash.com/photo-1490730141103-6ca3d7d8caaf?auto=format&fit=crop&w=800&q=80" },
    { text: "This feeling is temporary. You are resilient.", author: "MindEase", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" },
    { text: "Breathe in peace, breathe out tension.", author: "Ancient Wisdom", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80" },
    { text: "Your hard work is paying off, even if unseen.", author: "MindEase", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80" },
    { text: "Focus on the beauty of the present moment.", author: "Thích Nhất Hạnh", img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80" },
    { text: "The sun rises every day — so will you.", author: "MindEase", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80" },
    { text: "Healing is not linear. Be patient with yourself.", author: "Unknown", img: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=800&q=80" },
];

const AFFIRMATIONS = [
    "💜 I am worthy of love, rest and peace.",
    "🌟 I choose progress over perfection today.",
    "🌿 My feelings are valid and will pass.",
    "✨ I have survived 100% of my hard days.",
    "🫂 I deserve kindness, especially from myself.",
    "🌊 I release what I cannot control.",
    "🔥 I am resilient. Challenges make me stronger.",
    "🌸 My best is always enough.",
];

const WisdomSection = () => {
    const [card, setCard] = useState(0);
    const [points, setPoints] = useState(0);
    const [fade, setFade] = useState(true);
    const [affIdx, setAffIdx] = useState(0);
    const dailyQuote = QUOTES[new Date().getDay() % QUOTES.length];

    useEffect(() => {
        axios.get('/api/relax/flashcards/points').then(r => setPoints(r.data.points)).catch(() => { });
    }, []);

    const nextCard = async () => {
        setFade(false);
        setTimeout(async () => {
            setCard(p => (p + 1) % QUOTES.length);
            setFade(true);
            try { const r = await axios.post('/api/relax/flashcards/points', { points: 5 }); setPoints(r.data.points); } catch { }
        }, 350);
    };

    const nextAff = () => setAffIdx(p => (p + 1) % AFFIRMATIONS.length);

    return (
        <div>
            {/* Daily Quote */}
            <div style={{
                background: 'linear-gradient(135deg, #6C63FF 0%, #A29BFE 100%)', borderRadius: '28px',
                padding: '2.5rem', color: 'white', marginBottom: '3rem', textAlign: 'center', position: 'relative', overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute', top: '-40px', right: '-40px', width: '150px', height: '150px',
                    background: 'rgba(255,255,255,0.08)', borderRadius: '50%'
                }} />
                <p style={{ fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', opacity: 0.8, marginBottom: '1rem' }}>
                    ☀️ Today's Wisdom
                </p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '400', lineHeight: '1.6', color: 'white', margin: '0 0 1rem' }}>
                    "{dailyQuote.text}"
                </h3>
                <span style={{ opacity: 0.7, fontSize: '0.9rem' }}>— {dailyQuote.author}</span>
            </div>

            {/* Points Badge */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{
                    display: 'inline-flex', alignItems: 'center', background: 'linear-gradient(135deg,#FFD700,#FFA000)',
                    color: 'white', padding: '10px 24px', borderRadius: '50px',
                    fontWeight: '900', fontSize: '0.78rem', letterSpacing: '2px',
                    boxShadow: '0 8px 20px rgba(255,160,0,0.25)', textTransform: 'uppercase'
                }}>
                    <FaStar style={{ marginRight: '8px' }} /> Level {Math.floor(points / 50) + 1} • {points} Points
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--sidebar-text)' }}>Card {card + 1} / {QUOTES.length}</span>
            </div>

            {/* Flashcard */}
            <div style={{
                maxWidth: '620px', margin: '0 auto 2.5rem', background: 'white', borderRadius: '28px',
                overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.10)',
                opacity: fade ? 1 : 0, transform: fade ? 'scale(1)' : 'scale(0.97)',
                transition: 'all 0.35s ease'
            }}>
                <div style={{ height: '300px', overflow: 'hidden' }}>
                    <img src={QUOTES[card].img} alt="Wisdom" onError={e => e.target.src = QUOTES[0].img}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '2.5rem', textAlign: 'center' }}>
                    <FaLightbulb size={28} style={{ color: '#FFD700', marginBottom: '1.2rem' }} />
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '500', color: '#2D3748', lineHeight: '1.6', margin: '0 0 0.5rem' }}>
                        "{QUOTES[card].text}"
                    </h3>
                    <span style={{ color: '#A0AEC0', fontSize: '0.85rem' }}>— {QUOTES[card].author}</span>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <button onClick={nextCard} style={{
                    background: 'var(--primary-color)', color: 'white',
                    padding: '16px 48px', fontSize: '0.95rem', letterSpacing: '2px', textTransform: 'uppercase',
                    fontWeight: '700', borderRadius: '50px', cursor: 'pointer', border: 'none',
                    boxShadow: '0 12px 24px rgba(108,99,255,0.25)'
                }}>
                    Next Wisdom Card
                </button>
            </div>

            {/* Daily Affirmation */}
            <div style={{
                background: 'linear-gradient(135deg, #FFF5F7 0%, #FFF0F6 100%)', borderRadius: '24px',
                padding: '2.5rem', textAlign: 'center', border: '1px solid #FFD6E7'
            }}>
                <p style={{ fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#FF9A9E', marginBottom: '1.5rem' }}>
                    💜 Daily Affirmation
                </p>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '500', color: '#2D3748', lineHeight: '1.7', margin: '0 0 2rem' }}>
                    {AFFIRMATIONS[affIdx]}
                </h3>
                <button onClick={nextAff} style={{
                    background: 'linear-gradient(135deg, #FF9A9E, #FECFEF)', color: 'white',
                    padding: '12px 32px', borderRadius: '50px', border: 'none', fontWeight: '700',
                    fontSize: '0.9rem', cursor: 'pointer'
                }}>
                    Next Affirmation
                </button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════════════
   SOOTHING – Breathing + Meditation + Calm Music
═══════════════════════════════════════════════════════ */
const SoothingSection = () => {
    const [mode, setMode] = useState('idle'); // idle | breathing | music
    const [breathPhase, setBreathPhase] = useState('ready'); // ready | inhale | hold | exhale | done
    const [phaseLabel, setPhaseLabel] = useState('Tap to Begin');
    const [query, setQuery] = useState('');
    const [tracks, setTracks] = useState([]);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [loading, setLoading] = useState(false);
    const breathRef = useRef(null);

    const startBreathing = () => {
        setMode('breathing');
        const cycle = [
            { phase: 'inhale', label: 'Inhale... 🌬️', dur: 4000 },
            { phase: 'hold', label: 'Hold... ✨', dur: 4000 },
            { phase: 'exhale', label: 'Exhale... 🌊', dur: 6000 },
            { phase: 'hold', label: 'Rest... 🌿', dur: 2000 },
        ];
        let delay = 0;
        const totalRounds = 4;
        for (let r = 0; r < totalRounds; r++) {
            cycle.forEach(c => {
                breathRef.current = setTimeout(() => {
                    setBreathPhase(c.phase);
                    setPhaseLabel(c.label);
                }, delay);
                delay += c.dur;
            });
        }
        setTimeout(() => { setBreathPhase('done'); setPhaseLabel('Well done! 🎉'); }, delay);
    };

    const stopBreathing = () => {
        clearTimeout(breathRef.current);
        setMode('idle');
        setBreathPhase('ready');
        setPhaseLabel('Tap to Begin');
    };

    const circleScale = breathPhase === 'inhale' ? 1.4 : breathPhase === 'exhale' ? 0.8 : 1;
    const circleColor = breathPhase === 'inhale' ? '#6C63FF' : breathPhase === 'hold' ? '#00D2D3' : breathPhase === 'exhale' ? '#00B894' : '#A29BFE';

    const handleMusicSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        try {
            const res = await axios.post('/api/relax/music/search', { query });
            setTracks(res.data.tracks || []);
        } catch { setTracks([]); }
        setLoading(false);
    };

    return (
        <div>
            {/* Breathing Circle */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h3 style={{
                    fontSize: '1.8rem', fontWeight: '200', letterSpacing: '4px', textTransform: 'uppercase',
                    color: 'var(--heading-color)', marginBottom: '0.5rem'
                }}>Breathing Exercise</h3>
                <p style={{ color: 'var(--sidebar-text)', opacity: 0.7, marginBottom: '3rem' }}>
                    Follow the circle — inhale as it expands, exhale as it contracts.
                </p>

                <div style={{ position: 'relative', width: '260px', height: '260px', margin: '0 auto 2.5rem', cursor: 'pointer' }}
                    onClick={mode !== 'breathing' ? startBreathing : undefined}>
                    {/* Outer ring */}
                    <div style={{
                        position: 'absolute', inset: 0, borderRadius: '50%',
                        border: `2px solid ${circleColor}30`, animation: 'breathRing 2s ease-in-out infinite'
                    }} />
                    {/* Main circle */}
                    <div style={{
                        position: 'absolute', inset: '20px', borderRadius: '50%',
                        background: `radial-gradient(circle, ${circleColor}22 0%, ${circleColor}08 100%)`,
                        border: `3px solid ${circleColor}`,
                        transform: `scale(${circleScale})`,
                        transition: breathPhase === 'inhale' ? 'all 4s ease-in' : breathPhase === 'exhale' ? 'all 6s ease-out' : 'all 2s ease',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: `0 0 40px ${circleColor}30`
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ fontSize: '2.2rem' }}>🌬️</span>
                            <p style={{ margin: '8px 0 0', fontSize: '1rem', fontWeight: '700', color: circleColor, letterSpacing: '1px' }}>
                                {phaseLabel}
                            </p>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    {mode !== 'breathing' ? (
                        <button onClick={startBreathing} style={{
                            background: 'var(--primary-color)', color: 'white',
                            padding: '14px 40px', borderRadius: '50px', fontWeight: '700', fontSize: '0.95rem',
                            border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(108,99,255,0.25)'
                        }}>
                            Start 4-4-6 Breathing
                        </button>
                    ) : (
                        <button onClick={stopBreathing} style={{
                            background: '#FF7675', color: 'white',
                            padding: '14px 40px', borderRadius: '50px', fontWeight: '700', border: 'none', cursor: 'pointer'
                        }}>
                            Stop
                        </button>
                    )}
                </div>
            </div>

            {/* Meditation Visual */}
            <div style={{
                borderRadius: '28px', overflow: 'hidden', marginBottom: '4rem',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                padding: '3rem', textAlign: 'center', position: 'relative'
            }}>
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '28px' }}>
                    {[...Array(6)].map((_, i) => (
                        <div key={i} style={{
                            position: 'absolute', borderRadius: '50%',
                            width: `${80 + i * 60}px`, height: `${80 + i * 60}px`,
                            top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            border: `1px solid rgba(162,155,254,${0.3 - i * 0.04})`,
                            animation: `meditationRing ${3 + i * 0.5}s ease-in-out infinite alternate`,
                        }} />
                    ))}
                </div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🧘</div>
                    <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: '300', letterSpacing: '3px' }}>GUIDED MEDITATION</h3>
                    <p style={{ color: 'rgba(255,255,255,0.6)', margin: '1rem 0 2rem', lineHeight: '1.7' }}>
                        Close your eyes. Focus on your breath.<br />Let thoughts pass like clouds — observe, don't attach.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {['5 min calm', '10 min deep focus', 'Sleep meditation'].map(t => (
                            <a key={t} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(t + ' guided meditation')}`}
                                target="_blank" rel="noreferrer"
                                style={{
                                    padding: '10px 22px', borderRadius: '50px', background: 'rgba(255,255,255,0.1)',
                                    color: 'white', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '600',
                                    border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)'
                                }}>
                                {t} →
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Calm Music Search */}
            <div>
                <h3 style={{
                    fontSize: '1.5rem', fontWeight: '300', letterSpacing: '3px', textTransform: 'uppercase',
                    textAlign: 'center', marginBottom: '2rem'
                }}>Musical Sanctuary</h3>
                <form onSubmit={handleMusicSearch} style={{
                    display: 'flex', maxWidth: '600px', margin: '0 auto 2.5rem',
                    background: 'white', borderRadius: '50px', padding: '6px 6px 6px 24px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #F0F3FF'
                }}>
                    <input type="text" value={query} onChange={e => setQuery(e.target.value)}
                        placeholder="Find your frequency (Zen, Lo-fi, Rain...)"
                        style={{
                            flex: 1, border: 'none', outline: 'none', background: 'transparent',
                            fontSize: '0.95rem', padding: 0, margin: 0
                        }} />
                    <button type="submit" style={{
                        background: 'var(--primary-color)', color: 'white',
                        borderRadius: '50px', padding: '0 32px', fontSize: '0.85rem', fontWeight: '700',
                        letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer', border: 'none', minHeight: '42px'
                    }}>
                        Search
                    </button>
                </form>
                {loading && <p style={{ textAlign: 'center', color: 'var(--sidebar-text)' }}>Finding calm frequencies...</p>}
                {currentTrack && (
                    <div style={{ marginBottom: '2rem', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
                        <div style={{ padding: '1rem 1.5rem', background: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                <div style={{ background: 'var(--primary-color)', padding: '10px', borderRadius: '12px', color: 'white' }}><FaPlay /></div>
                                <div><strong>{currentTrack.name}</strong><br /><span style={{ fontSize: '0.8rem', color: '#9BA4B4' }}>Now Playing</span></div>
                            </div>
                            <button onClick={() => setCurrentTrack(null)} style={{ background: '#F7FAFC', border: 'none', borderRadius: '50%', width: '38px', height: '38px', cursor: 'pointer' }}><FaTimes /></button>
                        </div>
                        <iframe width="100%" height="280" src={`https://www.youtube.com/embed/${currentTrack.id}?autoplay=1`}
                            title="Soothing Audio" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen />
                    </div>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px,1fr))', gap: '1.5rem' }}>
                    {tracks.map(t => (
                        <div key={t.id} onClick={() => setCurrentTrack(t)} style={{
                            background: 'white', borderRadius: '22px', overflow: 'hidden', cursor: 'pointer',
                            border: '1px solid #F0F3FF', transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.08)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                            <div style={{ aspectRatio: '1', background: '#F7FAFC', overflow: 'hidden', position: 'relative' }}>
                                {t.image ? <img src={t.image} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#A29BFE,#6C63FF)' }}><FaMusic size={40} color="white" /></div>}
                                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: '0.3s' }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                                    <div style={{ background: 'white', padding: '14px', borderRadius: '50%', color: 'var(--primary-color)' }}><FaPlay /></div>
                                </div>
                            </div>
                            <div style={{ padding: '1rem' }}>
                                <div style={{ fontWeight: '700', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</div>
                                <div style={{ fontSize: '0.8rem', color: '#718096' }}>{t.artist}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes breathRing { 0%{transform:scale(1);opacity:0.5} 100%{transform:scale(1.1);opacity:0.2} }
                @keyframes meditationRing { 0%{transform:translate(-50%,-50%) scale(0.95);opacity:0.4} 100%{transform:translate(-50%,-50%) scale(1.05);opacity:0.8} }
            `}</style>
        </div>
    );
};

/* ═══════════════════════════════════════════════════════
   PLAY – Poki Games + Drawing Canvas + Mini Games
═══════════════════════════════════════════════════════ */
const PlaySection = () => {
    const [game, setGame] = useState('poki'); // poki | drawing | memory | reflex

    const gameTabs = [
        { id: 'poki', label: '🎮 Poki Games' },
        { id: 'drawing', label: '🎨 Drawing Canvas' },
        { id: 'memory', label: '🧠 Memory Match' },
        { id: 'reflex', label: '⚡ Reflex Test' },
    ];

    return (
        <div>
            {/* Tab selector */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {gameTabs.map(g => (
                    <button key={g.id} onClick={() => setGame(g.id)} style={{
                        padding: '12px 26px', borderRadius: '50px', fontWeight: '700', fontSize: '0.9rem',
                        background: game === g.id ? 'var(--primary-color)' : 'white',
                        color: game === g.id ? 'white' : 'var(--sidebar-text)',
                        border: game === g.id ? 'none' : '1px solid #E2E8F0',
                        cursor: 'pointer', transition: 'all 0.25s ease',
                        boxShadow: game === g.id ? '0 8px 20px rgba(108,99,255,0.3)' : 'none'
                    }}>{g.label}</button>
                ))}
            </div>

            {/* POKI redirect page */}
            {game === 'poki' && (
                <div style={{
                    borderRadius: '28px', overflow: 'hidden',
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                    padding: '4rem 2rem', textAlign: 'center', position: 'relative'
                }}>
                    {/* Floating game icons as decoration */}
                    {['🎯', '🧩', '🚀', '🃏', '🏆', '⭐', '🎲', '👾'].map((em, i) => (
                        <div key={i} style={{
                            position: 'absolute', fontSize: `${1.2 + (i % 3) * 0.4}rem`,
                            top: `${10 + (i * 11) % 70}%`, left: `${5 + (i * 13) % 90}%`,
                            opacity: 0.15, pointerEvents: 'none',
                            animation: `floatIcon ${3 + i * 0.4}s ease-in-out infinite alternate`
                        }}>{em}</div>
                    ))}

                    <div style={{ position: 'relative', zIndex: 2 }}>
                        {/* Logo area */}
                        <div style={{
                            width: '100px', height: '100px', borderRadius: '28px',
                            background: 'linear-gradient(135deg,#e74c3c,#e67e22)',
                            margin: '0 auto 2rem', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: '3rem',
                            boxShadow: '0 20px 50px rgba(231,76,60,0.5)'
                        }}>🎮</div>

                        <h2 style={{
                            color: 'white', fontSize: '2.5rem', fontWeight: '800',
                            marginBottom: '0.5rem', letterSpacing: '1px'
                        }}>
                            POKI Games
                        </h2>
                        <p style={{
                            color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem',
                            marginBottom: '0.75rem', maxWidth: '480px', margin: '0 auto 1rem',
                            lineHeight: '1.6'
                        }}>
                            Take a fun mental break with 500+ free casual games!
                            Gaming is a proven mood booster and stress reliever. 🌟
                        </p>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '2.5rem' }}>
                            Opens in a new tab — your progress here is saved.
                        </p>

                        {/* Main CTA */}
                        <a href="https://poki.com" target="_blank" rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '12px',
                                background: 'linear-gradient(135deg, #e74c3c 0%, #e67e22 100%)',
                                color: 'white', textDecoration: 'none',
                                padding: '18px 56px', borderRadius: '50px',
                                fontWeight: '900', fontSize: '1.2rem', letterSpacing: '1px',
                                boxShadow: '0 16px 40px rgba(231,76,60,0.45)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                marginBottom: '2.5rem'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 24px 50px rgba(231,76,60,0.55)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(231,76,60,0.45)'; }}>
                            🎮 Play on Poki →
                        </a>

                        {/* Genre quick links */}
                        <div>
                            <p style={{
                                color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem',
                                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem'
                            }}>
                                Popular Categories
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                                {[
                                    { label: '🧩 Puzzle', url: 'https://poki.com/en/puzzle' },
                                    { label: '🏃 Action', url: 'https://poki.com/en/action' },
                                    { label: '🎯 Shooting', url: 'https://poki.com/en/shooting' },
                                    { label: '🏎️ Racing', url: 'https://poki.com/en/racing' },
                                    { label: '🧠 Brain', url: 'https://poki.com/en/brain' },
                                    { label: '🃏 Card', url: 'https://poki.com/en/card' },
                                ].map((cat) => (
                                    <a key={cat.label} href={cat.url} target="_blank" rel="noopener noreferrer"
                                        style={{
                                            padding: '9px 20px', borderRadius: '50px',
                                            background: 'rgba(255,255,255,0.08)',
                                            border: '1px solid rgba(255,255,255,0.15)',
                                            color: 'white', textDecoration: 'none',
                                            fontSize: '0.85rem', fontWeight: '600',
                                            backdropFilter: 'blur(8px)', transition: 'all 0.2s'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                                        {cat.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Wellness note */}
                        <div style={{
                            marginTop: '3rem', background: 'rgba(255,255,255,0.06)',
                            borderRadius: '20px', padding: '1.5rem', maxWidth: '500px', margin: '3rem auto 0',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <p style={{
                                color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem',
                                margin: 0, lineHeight: '1.6'
                            }}>
                                💡 <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Wellness Tip:</strong> Casual gaming for 15–20 minutes
                                can reduce cortisol levels and mental fatigue. Set a timer and enjoy
                                your break guilt-free! 😊
                            </p>
                        </div>
                    </div>

                    <style>{`
                        @keyframes floatIcon {
                            0%  { transform: translateY(0px) rotate(0deg); }
                            100% { transform: translateY(-20px) rotate(15deg); }
                        }
                    `}</style>
                </div>
            )}

            {game === 'drawing' && <DrawingCanvas />}
            {game === 'memory' && <MemoryGame />}
            {game === 'reflex' && <ReflexGame />}
        </div>
    );
};

/* ─── Drawing Canvas ─── */
const DrawingCanvas = () => {
    const ref = useRef(null);
    const [drawing, setDrawing] = useState(false);
    const [color, setColor] = useState('#6C63FF');
    const [size, setSize] = useState(5);
    const [tool, setTool] = useState('brush');
    const presetColors = ['#6C63FF', '#FF7675', '#00D2D3', '#00B894', '#FFB800', '#2D3436', '#FD79A8', '#FDCB6E'];

    useEffect(() => {
        const c = ref.current; const ctx = c.getContext('2d');
        ctx.fillStyle = '#FAFBFF'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    }, []);

    const getPos = (e) => {
        const r = ref.current.getBoundingClientRect();
        const scaleX = ref.current.width / r.width;
        const scaleY = ref.current.height / r.height;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: (clientX - r.left) * scaleX, y: (clientY - r.top) * scaleY };
    };

    const start = (e) => { e.preventDefault(); const { x, y } = getPos(e); const ctx = ref.current.getContext('2d'); ctx.beginPath(); ctx.moveTo(x, y); setDrawing(true); };
    const draw = (e) => { e.preventDefault(); if (!drawing) return; const { x, y } = getPos(e); const ctx = ref.current.getContext('2d'); ctx.strokeStyle = tool === 'eraser' ? '#FAFBFF' : color; ctx.lineWidth = tool === 'eraser' ? size * 3 : size; ctx.lineTo(x, y); ctx.stroke(); };
    const end = () => setDrawing(false);
    const clear = () => { const c = ref.current; const ctx = c.getContext('2d'); ctx.fillStyle = '#FAFBFF'; ctx.fillRect(0, 0, c.width, c.height); };
    const save = () => { const a = document.createElement('a'); a.download = 'mindease-art.png'; a.href = ref.current.toDataURL(); a.click(); };

    return (
        <div style={{ background: 'white', borderRadius: '28px', padding: '1.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button onClick={() => setTool('brush')} style={{ background: tool === 'brush' ? 'var(--primary-color)' : '#F0F3FF', color: tool === 'brush' ? 'white' : '#636E72', padding: '10px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}><FaPaintBrush /></button>
                    <button onClick={() => setTool('eraser')} style={{ background: tool === 'eraser' ? '#FF7675' : '#F0F3FF', color: tool === 'eraser' ? 'white' : '#636E72', padding: '10px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}><FaEraser /></button>
                    <input type="range" min="1" max="40" value={size} onChange={e => setSize(e.target.value)} style={{ width: '90px' }} />
                    <span style={{ fontSize: '0.8rem', color: '#9BA4B4' }}>{size}px</span>
                </div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                    {presetColors.map(c => (
                        <button key={c} onClick={() => { setColor(c); setTool('brush'); }}
                            style={{ width: '28px', height: '28px', borderRadius: '50%', background: c, padding: 0, border: color === c && tool === 'brush' ? '3px solid #999' : '2px solid transparent', cursor: 'pointer' }} />
                    ))}
                    <input type="color" value={color} onChange={e => { setColor(e.target.value); setTool('brush'); }}
                        style={{ width: '30px', height: '30px', padding: 0, border: 'none', background: 'none', cursor: 'pointer', borderRadius: '50%' }} />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={clear} style={{ background: '#FF7675', color: 'white', padding: '10px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}><FaTrash /> Clear</button>
                    <button onClick={save} style={{ background: '#00B894', color: 'white', padding: '10px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}><FaSave /> Save</button>
                </div>
            </div>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '2px solid #F0F3FF', cursor: 'crosshair', touchAction: 'none' }}>
                <canvas ref={ref} width={900} height={500}
                    onMouseDown={start} onMouseMove={draw} onMouseUp={end} onMouseLeave={end}
                    onTouchStart={start} onTouchMove={draw} onTouchEnd={end}
                    style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <p style={{ textAlign: 'center', color: '#A0AEC0', fontSize: '0.82rem', marginTop: '1rem' }}>
                🎨 Express freely — art therapy reduces cortisol by up to 75%!
            </p>
        </div>
    );
};

/* ─── Memory Match Game ─── */
const EMOJI_PAIRS = ['🌸', '🌊', '🌙', '⭐', '🦋', '🌈', '🌿', '🎵'];
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

const MemoryGame = () => {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [won, setWon] = useState(false);

    const init = () => {
        const deck = shuffle([...EMOJI_PAIRS, ...EMOJI_PAIRS].map((e, i) => ({ id: i, emoji: e, matched: false })));
        setCards(deck); setFlipped([]); setMatched([]); setMoves(0); setWon(false);
    };
    useEffect(() => { init(); }, []);

    const flip = (id) => {
        if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);
        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            const [a, b] = newFlipped.map(i => cards.find(c => c.id === i));
            if (a.emoji === b.emoji) {
                const nm = [...matched, a.id, b.id];
                setMatched(nm);
                setFlipped([]);
                if (nm.length === cards.length) setWon(true);
            } else {
                setTimeout(() => setFlipped([]), 900);
            }
        }
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '1rem', color: 'var(--sidebar-text)' }}>Moves: <strong>{moves}</strong></div>
                <h3 style={{ margin: 0, fontSize: '1.3rem' }}>🧠 Memory Match</h3>
                <button onClick={init} style={{ background: 'var(--primary-color)', color: 'white', padding: '8px 18px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>Restart</button>
            </div>
            {won && <div style={{ background: 'linear-gradient(135deg,#00B894,#00D2D3)', color: 'white', padding: '1.5rem', borderRadius: '20px', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: '700' }}>🎉 You matched all cards in {moves} moves! Great focus!</div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', maxWidth: '480px', margin: '0 auto' }}>
                {cards.map(c => {
                    const visible = flipped.includes(c.id) || matched.includes(c.id);
                    return (
                        <div key={c.id} onClick={() => flip(c.id)} style={{
                            height: '90px', borderRadius: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: '2rem', fontWeight: '700',
                            background: visible ? 'white' : 'linear-gradient(135deg, var(--primary-color), #A29BFE)',
                            border: `2px solid ${matched.includes(c.id) ? '#00B894' : '#F0F3FF'}`,
                            boxShadow: matched.includes(c.id) ? '0 4px 16px rgba(0,184,148,0.3)' : '0 4px 12px rgba(0,0,0,0.05)',
                            transition: 'all 0.25s ease', transform: visible ? 'scale(1)' : 'scale(0.97)',
                        }}>{visible ? c.emoji : '？'}</div>
                    );
                })}
            </div>
        </div>
    );
};

/* ─── Reflex Test Game ─── */
const ReflexGame = () => {
    const [state, setState] = useState('idle'); // idle | wait | ready | result
    const [startTime, setStart] = useState(null);
    const [reaction, setReact] = useState(null);
    const [best, setBest] = useState(null);
    const timerRef = useRef(null);

    const begin = () => {
        setState('wait');
        setReact(null);
        const delay = 2000 + Math.random() * 4000;
        timerRef.current = setTimeout(() => { setState('ready'); setStart(Date.now()); }, delay);
    };

    const tap = () => {
        if (state === 'wait') {
            clearTimeout(timerRef.current);
            setState('idle');
            alert('Too early! Wait for green. 😄');
            return;
        }
        if (state === 'ready') {
            const ms = Date.now() - startTime;
            setReact(ms);
            setBest(b => b === null || ms < b ? ms : b);
            setState('result');
        }
    };

    const grade = reaction < 200 ? { label: 'Superhuman! 🚀', color: '#00B894' }
        : reaction < 300 ? { label: 'Lightning fast! ⚡', color: '#6C63FF' }
            : reaction < 450 ? { label: 'Average human ✅', color: '#FFB800' }
                : { label: 'Keep practising 🙂', color: '#FF7675' };

    return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⚡ Reflex Speed Test</h3>
            <p style={{ color: 'var(--sidebar-text)', marginBottom: '2.5rem' }}>Tap the circle as fast as you can when it turns green!</p>
            {best !== null && <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--sidebar-text)' }}>Best: <strong style={{ color: 'var(--primary-color)' }}>{best}ms</strong></div>}
            <div onClick={tap} style={{
                width: '200px', height: '200px', borderRadius: '50%', margin: '0 auto 2rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', fontWeight: '700', letterSpacing: '1px',
                background: state === 'ready' ? 'linear-gradient(135deg,#00B894,#1DD1A1)' : state === 'wait' ? 'linear-gradient(135deg,#FF7675,#FAB1A0)' : 'linear-gradient(135deg,#6C63FF,#A29BFE)',
                color: 'white', transition: 'background 0.1s',
                boxShadow: state === 'ready' ? '0 0 60px rgba(0,184,148,0.5)' : '0 20px 40px rgba(108,99,255,0.25)',
                transform: state === 'ready' ? 'scale(1.05)' : 'scale(1)',
            }}>
                {state === 'idle' && 'TAP TO START'}
                {state === 'wait' && 'WAIT...'}
                {state === 'ready' && 'TAP NOW!'}
                {state === 'result' && `${reaction}ms`}
            </div>
            {state === 'result' && (
                <div>
                    <div style={{ fontSize: '1.3rem', fontWeight: '700', color: grade.color, marginBottom: '1.5rem' }}>{grade.label}</div>
                    <button onClick={begin} style={{ background: 'var(--primary-color)', color: 'white', padding: '12px 36px', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: '700' }}>Try Again</button>
                </div>
            )}
            {state === 'idle' && (
                <button onClick={begin} style={{ background: 'var(--primary-color)', color: 'white', padding: '12px 40px', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: '700', fontSize: '1rem' }}>
                    Start Test
                </button>
            )}
        </div>
    );
};

export default Relax;
