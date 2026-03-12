import { useState, useEffect } from 'react';
import { FaLeaf, FaHeart, FaCheckCircle, FaChevronLeft, FaChevronRight, FaWind } from 'react-icons/fa';

const yogaPoses = [
    {
        name: 'Surya Namaskar',
        sanskrit: 'सूर्य नमस्कार',
        benefit: 'Energises the entire body, improves flexibility, boosts circulation, and sets a positive tone for the day.',
        difficulty: 'Beginner',
        duration: '5–10 min',
        breathTip: 'Inhale as you extend, exhale as you fold.',
        img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Vrikshasana',
        sanskrit: 'वृक्षासन',
        benefit: 'Develops balance, focus, and stability. Strengthens legs and core while calming the mind.',
        difficulty: 'Beginner',
        duration: '1–3 min each side',
        breathTip: 'Breathe naturally. Focus gaze on a fixed point to steady balance.',
        img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Bhujangasana',
        sanskrit: 'भुजंगासन',
        benefit: 'Opens the chest, increases spinal flexibility, relieves lower back pain and reduces fatigue.',
        difficulty: 'Beginner',
        duration: '30–60 sec',
        breathTip: 'Inhale to rise up, hold at peak, exhale to lower slowly.',
        img: 'https://images.unsplash.com/photo-1599447421416-3414502d18a5?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Padmasana',
        sanskrit: 'पद्मासन',
        benefit: 'Ideal meditation posture. Calms the nervous system, improves hip flexibility, and deepens focus.',
        difficulty: 'Intermediate',
        duration: '5–20 min',
        breathTip: 'Breathe in 4 counts, out 6. Let the breath become effortless.',
        img: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: "Child's Pose",
        sanskrit: 'बालासन',
        benefit: 'Deeply calms the brain, relieves stress and anxiety. Gently stretches hips, thighs and ankles.',
        difficulty: 'Beginner',
        duration: '1–5 min',
        breathTip: 'Breathe into your back body. Feel it rise and fall with each breath.',
        img: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Warrior I',
        sanskrit: 'वीरभद्रासन I',
        benefit: 'Builds stamina, strength and focus. Stretches the chest and improves hip flexibility.',
        difficulty: 'Beginner',
        duration: '30–60 sec each side',
        breathTip: 'Inhale to extend arms up. Breathe steadily to maintain the pose.',
        img: 'https://images.unsplash.com/photo-1549576490-b0b4831da60a?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Warrior II',
        sanskrit: 'वीरभद्रासन II',
        benefit: 'Strengthens legs, opens hips, and enhances concentration and willpower.',
        difficulty: 'Beginner',
        duration: '30–60 sec each side',
        breathTip: 'Breathe evenly. On exhale, sink deeper into the lunge.',
        img: 'https://images.unsplash.com/photo-1599901860904-17e6df7014fb?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Triangle Pose',
        sanskrit: 'त्रिकोणासन',
        benefit: 'Improves digestion, reduces anxiety, increases shoulder and thoracic spine mobility.',
        difficulty: 'Beginner',
        duration: '30–60 sec each side',
        breathTip: 'Inhale to lengthen spine, exhale to rotate and open chest.',
        img: 'https://images.unsplash.com/photo-1499728603263-13726abce5fd?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Bridge Pose',
        sanskrit: 'सेतुबन्धासन',
        benefit: 'Stretches spine, chest & neck. Relieves mild depression, anxiety, and back pain.',
        difficulty: 'Beginner',
        duration: '30–60 sec',
        breathTip: 'Inhale to lift hips, breathe normally at peak, exhale to lower.',
        img: 'https://images.unsplash.com/photo-1562000241-b23f81ad4670?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Plank Pose',
        sanskrit: 'फलकासन',
        benefit: 'Builds core strength, mental endurance, and full-body stability.',
        difficulty: 'Intermediate',
        duration: '20–60 sec',
        breathTip: 'Breathe steadily. Deep breaths help sustain the hold longer.',
        img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Eagle Pose',
        sanskrit: 'गरुडासन',
        benefit: 'Enhances balance and concentration. Releases tension from shoulders and upper back.',
        difficulty: 'Intermediate',
        duration: '30–60 sec each side',
        breathTip: 'Focus on a fixed point. Breathe deeply to maintain steady balance.',
        img: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Pigeon Pose',
        sanskrit: 'कपोतासन',
        benefit: 'Deep hip opener that releases stored emotional tension. Reduces anxiety and stress.',
        difficulty: 'Intermediate',
        duration: '1–3 min each side',
        breathTip: 'Exhale into the depth. Breathe through any discomfort — it holds emotions.',
        img: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Mountain Pose',
        sanskrit: 'ताड़ासन',
        benefit: 'The foundation of all standing poses. Improves posture, awareness, and steady presence.',
        difficulty: 'Beginner',
        duration: '1–3 min',
        breathTip: 'Breathe fully and evenly. Grow tall with each inhale.',
        img: 'https://images.unsplash.com/photo-1524673317493-2859bf7ecd19?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Savasana',
        sanskrit: 'शवासन',
        benefit: 'Final relaxation that integrates practice. Calms the nervous system and deeply restores energy.',
        difficulty: 'Beginner',
        duration: '5–15 min',
        breathTip: 'Let breathing become natural. Observe without controlling.',
        img: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1200&q=80',
    },
    {
        name: 'Cat-Cow Pose',
        sanskrit: 'मार्जारासन',
        benefit: 'Improves spinal coordination, relieving back tension and stimulating abdominal organs.',
        difficulty: 'Beginner',
        duration: '2–5 min',
        breathTip: 'Inhale to arch (cow), exhale to round (cat). Let breath lead the movement.',
        img: 'https://images.unsplash.com/photo-1591343395902-1adcb454c2e4?auto=format&fit=crop&w=1200&q=80',
    },
];

const DIFFICULTY_COLOR = {
    Beginner: { bg: '#E8F5E9', text: '#2E7D32' },
    Intermediate: { bg: '#FFF3E0', text: '#E65100' },
    Advanced: { bg: '#FCE4EC', text: '#AD1457' },
};

const BREATHING_PHASES = ['inhale', 'hold', 'exhale', 'rest'];
const PHASE_LABEL = { inhale: 'Inhale 🌬️', hold: 'Hold ✨', exhale: 'Exhale 🌊', rest: 'Rest 🌿' };
const PHASE_DUR = { inhale: 4, hold: 2, exhale: 5, rest: 2 };
const PHASE_SCALE = { inhale: 1.3, hold: 1.3, exhale: 0.85, rest: 0.85 };
const PHASE_COLOR = { inhale: '#6C63FF', hold: '#00D2D3', exhale: '#00B894', rest: '#A29BFE' };

const HobbyYoga = () => {
    const [current, setCurrent] = useState(0);
    const [phase, setPhase] = useState('inhale');
    const [phaseIdx, setPhaseIdx] = useState(0);
    const [breathOn, setBreathOn] = useState(false);
    const [imgError, setImgError] = useState({});

    const fallback = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80';

    /* breathing sync cycle */
    useEffect(() => {
        if (!breathOn) return;
        const dur = PHASE_DUR[BREATHING_PHASES[phaseIdx]] * 1000;
        const t = setTimeout(() => {
            const next = (phaseIdx + 1) % BREATHING_PHASES.length;
            setPhaseIdx(next);
            setPhase(BREATHING_PHASES[next]);
        }, dur);
        return () => clearTimeout(t);
    }, [breathOn, phaseIdx]);

    const pose = yogaPoses[current];
    const diff = DIFFICULTY_COLOR[pose.difficulty] || DIFFICULTY_COLOR.Beginner;

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-color)', margin: '0 0 0.4rem' }}>Yoga Asanas Gallery 🧘</h3>
                    <p style={{ color: '#636E72', fontSize: '0.95rem', margin: 0 }}>
                        {yogaPoses.length} mindful poses for physical and mental harmony.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => setCurrent(p => (p - 1 + yogaPoses.length) % yogaPoses.length)}
                        style={{ background: 'white', border: '1px solid #F0F3FF', color: 'var(--primary-color)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <FaChevronLeft />
                    </button>
                    <button onClick={() => setCurrent(p => (p + 1) % yogaPoses.length)}
                        style={{ background: 'var(--primary-color)', border: 'none', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <FaChevronRight />
                    </button>
                </div>
            </div>

            {/* Featured Pose Card */}
            <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1.2fr 1fr', minHeight: '420px' }}>
                <div style={{ overflow: 'hidden', position: 'relative' }}>
                    <img key={pose.img} src={imgError[current] ? fallback : pose.img}
                        alt={pose.name} onError={() => setImgError(p => ({ ...p, [current]: true }))}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'scale-up 0.45s ease' }} />
                    {/* Breathing Overlay */}
                    {breathOn && (
                        <div style={{
                            position: 'absolute', bottom: '20px', left: '20px',
                            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255,255,255,0.3)', borderRadius: '16px',
                            padding: '10px 18px', color: 'white', display: 'flex', alignItems: 'center', gap: '10px'
                        }}>
                            <div style={{
                                width: '14px', height: '14px', borderRadius: '50%',
                                background: PHASE_COLOR[phase],
                                transform: `scale(${PHASE_SCALE[phase]})`,
                                transition: `all ${PHASE_DUR[phase]}s ease`,
                                boxShadow: `0 0 12px ${PHASE_COLOR[phase]}`
                            }} />
                            <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{PHASE_LABEL[phase]}</span>
                        </div>
                    )}
                </div>

                <div style={{
                    padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    background: 'linear-gradient(135deg, white 0%, #F8FBFF 100%)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                        <FaLeaf size={20} color="var(--primary-color)" />
                        <span style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.72rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                            Pose {current + 1} / {yogaPoses.length}
                        </span>
                    </div>

                    <h2 style={{ fontSize: '2.2rem', marginBottom: '0.25rem', fontWeight: '800' }}>{pose.name}</h2>
                    <p style={{ fontSize: '1rem', color: '#9BA4B4', fontStyle: 'italic', marginBottom: '1.5rem' }}>{pose.sanskrit}</p>

                    {/* Badges */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                        <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', background: diff.bg, color: diff.text }}>
                            {pose.difficulty}
                        </span>
                        <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', background: '#E8EAF6', color: '#3949AB' }}>
                            ⏱ {pose.duration}
                        </span>
                    </div>

                    <div style={{
                        background: 'rgba(108,99,255,0.05)', padding: '18px', borderRadius: '16px',
                        borderLeft: '4px solid var(--primary-color)', marginBottom: '1.5rem'
                    }}>
                        <p style={{ margin: 0, fontSize: '1rem', color: '#636E72', lineHeight: '1.65' }}>
                            <strong>Benefits:</strong> {pose.benefit}
                        </p>
                    </div>

                    <div style={{ background: '#E3F2FD', padding: '14px', borderRadius: '12px', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <FaWind size={14} color="#1565C0" />
                            <strong style={{ fontSize: '0.8rem', color: '#1565C0', textTransform: 'uppercase', letterSpacing: '1px' }}>Breathing Tip</strong>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.88rem', color: '#1565C0' }}>{pose.breathTip}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <button onClick={() => setBreathOn(b => !b)}
                            style={{
                                flex: 1, padding: '12px', borderRadius: '14px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer',
                                background: breathOn ? '#00B894' : 'var(--primary-color)', color: 'white', border: 'none'
                            }}>
                            {breathOn ? '⏹ Stop Sync' : '▶ Start Breathing Sync'}
                        </button>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: '#1DD1A1' }}>
                                <FaCheckCircle /> Mind
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: '#FF7675' }}>
                                <FaHeart /> Body
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Breathing Sync Circle (when active) */}
            {breathOn && (
                <div style={{
                    textAlign: 'center', padding: '2rem', background: 'linear-gradient(135deg,#1a1a2e,#16213e)',
                    borderRadius: '28px', color: 'white'
                }}>
                    <p style={{ margin: '0 0 2rem', opacity: 0.7, fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                        Breathing Synchronisation Active
                    </p>
                    <div style={{ position: 'relative', width: '180px', height: '180px', margin: '0 auto 1.5rem' }}>
                        {[...Array(3)].map((_, i) => (
                            <div key={i} style={{
                                position: 'absolute', inset: `${i * -20}px`,
                                borderRadius: '50%', border: `1px solid ${PHASE_COLOR[phase]}${40 - i * 10}`,
                                transition: `all ${PHASE_DUR[phase]}s ease`,
                                transform: `scale(${PHASE_SCALE[phase]})`,
                            }} />
                        ))}
                        <div style={{
                            position: 'absolute', inset: 0, borderRadius: '50%',
                            background: `radial-gradient(circle, ${PHASE_COLOR[phase]}33 0%, ${PHASE_COLOR[phase]}08 100%)`,
                            border: `3px solid ${PHASE_COLOR[phase]}`,
                            transform: `scale(${PHASE_SCALE[phase]})`,
                            transition: `all ${PHASE_DUR[phase]}s ease`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: `0 0 40px ${PHASE_COLOR[phase]}40`,
                        }}>
                            <span style={{ fontSize: '2rem' }}>{phase === 'inhale' ? '🌬️' : phase === 'hold' ? '✨' : phase === 'exhale' ? '🌊' : '🌿'}</span>
                        </div>
                    </div>
                    <p style={{ fontSize: '1.4rem', fontWeight: '700', color: PHASE_COLOR[phase], margin: 0, letterSpacing: '1px' }}>
                        {PHASE_LABEL[phase]}
                    </p>
                    <p style={{ opacity: 0.5, fontSize: '0.82rem', marginTop: '0.5rem' }}>
                        {pose.breathTip}
                    </p>
                </div>
            )}

            {/* Full Grid */}
            <div>
                <h4 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--sidebar-text)', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    All Asanas
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px,1fr))', gap: '0.75rem' }}>
                    {yogaPoses.map((p, i) => (
                        <div key={i} onClick={() => setCurrent(i)} style={{
                            cursor: 'pointer', borderRadius: '14px', overflow: 'hidden',
                            border: current === i ? '3px solid var(--primary-color)' : '1px solid #EEE',
                            opacity: current === i ? 1 : 0.65, transition: 'all 0.25s ease', position: 'relative',
                            boxShadow: current === i ? '0 4px 16px rgba(108,99,255,0.25)' : 'none',
                        }}>
                            <img src={imgError[i] ? fallback : p.img.replace('w=1200', 'w=200')} alt={p.name}
                                onError={() => setImgError(prev => ({ ...prev, [i]: true }))}
                                style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
                            <div style={{ padding: '6px 8px', background: 'white' }}>
                                <p style={{
                                    margin: 0, fontSize: '0.7rem', fontWeight: '700', color: '#2D3748',
                                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                                }}>{p.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes scale-up { from{opacity:0;transform:scale(1.08)} to{opacity:1;transform:scale(1)} }
            `}</style>
        </div>
    );
};

export default HobbyYoga;
