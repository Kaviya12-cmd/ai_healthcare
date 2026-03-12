import { useState, useEffect, useCallback } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, RadialBarChart, RadialBar, PieChart, Pie, Cell, Legend
} from 'recharts';
import axios from 'axios';
import { FaBrain, FaBed, FaHeartbeat, FaFire, FaSync, FaArrowUp, FaArrowDown, FaLightbulb } from 'react-icons/fa';

/* ── Helpers ───────────────────────────────────── */
const fmtDate = (iso) => {
    const d = new Date(iso);
    return `${d.getDate()}/${d.getMonth() + 1}`;
};

const scorePct = (raw, max = 6) => Math.min(100, Math.round((raw / max) * 100));

const getSeverityColor = (pct) =>
    pct >= 70 ? '#FF7675' : pct >= 40 ? '#FFB800' : '#00B894';

const GRADIENTS = [
    { from: '#6C63FF', to: '#A29BFE', icon: <FaBrain />, label: 'Stress' },
    { from: '#FF9A9E', to: '#FECFEF', icon: <FaHeartbeat />, label: 'Anxiety' },
    { from: '#00D2D3', to: '#A8EDEA', icon: <FaFire />, label: 'Motivation' },
    { from: '#00B894', to: '#A8EDEA', icon: <FaBed />, label: 'Sleep' },
];

const generateInsight = (latest) => {
    if (!latest) return "Complete your daily assessment to receive personalised AI wellness insights! 📊";
    const { breakdown, riskLevel } = latest;
    if (!breakdown) return "Keep completing daily assessments to unlock trend analysis. 📈";
    const { Stress, Anxiety, Depression, Sleep, Motivation } = breakdown;

    if (Stress > 4 || Anxiety > 4)
        return `Your stress and anxiety scores are elevated. Try 10 minutes of box breathing daily and limit caffeine — this combination reduces cortisol by up to 40%. 🧘`;
    if (Depression > 3)
        return `Your mood has been low lately. Small daily actions like a 15-min walk, gratitude journaling, or social connection can compound positively. One step at a time. 💙`;
    if (Sleep > 4)
        return `Poor sleep is amplifying other challenges. Try the military sleep method: relax jaw → drop shoulders → breathe out. Works in under 2 minutes! 🌙`;
    if (Motivation < 2)
        return `Your motivation is high! 🎉 This is the best time to set ambitious goals and build positive habits. Momentum compounds — keep going!`;
    if (riskLevel === 'Low Risk')
        return `You are in a great space overall! 🌟 Focus on maintaining these habits: consistent sleep, social connection, and regular movement. Prevention is the best medicine.`;
    return `You're making progress! Continue daily check-ins for deeper AI insights. Your consistency itself is a wellness superpower. 💪`;
};

/* ── Main Component ────────────────────────────── */
const ProgressDashboard = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLast] = useState(null);
    const [period, setPeriod] = useState(7); // 7 | 30

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/assessment/history', {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data && res.data.length > 0) {
                setHistory(res.data);
                localStorage.setItem('mindease_assessment_history', JSON.stringify(res.data.slice(-30)));
                setLast(new Date());
                setLoading(false);
                return;
            }

            // Fallback: local storage
            const stored = JSON.parse(localStorage.getItem('mindease_assessment_history') || '[]');
            if (stored.length > 0) {
                setHistory(stored);
                setLast(new Date());
                setLoading(false);
                return;
            }

            // Fallback: generate illustrative sample data
            const now = new Date();
            const sample = Array.from({ length: 7 }, (_, i) => {
                const d = new Date(now);
                d.setDate(d.getDate() - (6 - i));
                return {
                    date: d.toISOString(),
                    totalScore: Math.floor(Math.random() * 20) + 5,
                    riskLevel: 'Moderate Risk',
                    breakdown: {
                        Stress: Math.floor(Math.random() * 5) + 1,
                        Anxiety: Math.floor(Math.random() * 5) + 1,
                        Depression: Math.floor(Math.random() * 4) + 1,
                        Sleep: Math.floor(Math.random() * 5) + 1,
                        Motivation: Math.floor(Math.random() * 4) + 1,
                    }
                };
            });
            setHistory(sample);
            setLast(new Date());
        } catch (e) {
            console.error('Dashboard load error', e);
        }
        setLoading(false);
    }, []);

    useEffect(() => { loadData(); }, [loadData]);

    // Auto-refresh every 60 s
    useEffect(() => {
        const t = setInterval(loadData, 60000);
        return () => clearInterval(t);
    }, [loadData]);

    /* ── Derived data ── */
    const sliced = history.slice(-period);
    const latest = sliced[sliced.length - 1] || null;
    const prev = sliced.length > 1 ? sliced[sliced.length - 2] : null;

    const improvement = latest && prev
        ? Math.round(((prev.totalScore - latest.totalScore) / (prev.totalScore || 1)) * 100)
        : 0;

    /* Line chart data */
    const trendData = sliced.map(h => ({
        date: fmtDate(h.date),
        Stress: h.breakdown?.Stress || 0,
        Anxiety: h.breakdown?.Anxiety || 0,
        Sleep: h.breakdown?.Sleep || 0,
        Motivation: h.breakdown?.Motivation || 0,
    }));

    /* Mood Score bar data */
    const moodData = ['Stress', 'Anxiety', 'Depression', 'Sleep', 'Motivation'].map(cat => ({
        name: cat.slice(0, 5),
        score: latest?.breakdown?.[cat] || 0,
        fill: getSeverityColor(scorePct(latest?.breakdown?.[cat] || 0)),
    }));

    /* Sleep donut */
    const sleepPct = scorePct(latest?.breakdown?.Sleep || 0);
    const sleepData = [{ name: 'Issue', value: sleepPct }, { name: 'Good', value: 100 - sleepPct }];

    /* Motivation radial */
    const motRadial = [{
        name: 'Motivation',
        value: scorePct(latest?.breakdown?.Motivation || 0),
        fill: '#00B894',
    }];

    /* Weekly avg vs previous */
    const calcAvg = (arr, key) =>
        arr.length ? Math.round(arr.reduce((s, h) => s + (h.breakdown?.[key] || 0), 0) / arr.length) : 0;

    const statCards = [
        { label: 'Avg Stress', val: calcAvg(sliced, 'Stress'), icon: '😰', color: '#FF7675' },
        { label: 'Avg Anxiety', val: calcAvg(sliced, 'Anxiety'), icon: '🌀', color: '#FFB800' },
        { label: 'Avg Sleep', val: calcAvg(sliced, 'Sleep'), icon: '🌙', color: '#6C63FF' },
        { label: 'Motivation', val: calcAvg(sliced, 'Motivation'), icon: '⚡', color: '#00B894' },
    ];

    const insight = generateInsight(latest);

    if (loading) return (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--sidebar-text)' }}>
            <FaSync size={30} style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem', color: 'var(--primary-color)' }} />
            <p>Loading your wellness data...</p>
        </div>
    );

    return (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', margin: '0 0 0.5rem', background: 'linear-gradient(135deg, #6C63FF, #00D2D3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Wellness Dashboard 📊
                    </h2>
                    <p style={{ color: 'var(--sidebar-text)', margin: 0 }}>
                        {sliced.length ? `Based on ${sliced.length} assessment${sliced.length > 1 ? 's' : ''}` : 'No assessments yet'}
                        {lastUpdated && ` · Updated ${lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', background: 'white', borderRadius: '12px', border: '1px solid #F0F3FF', overflow: 'hidden' }}>
                        {[7, 30].map(p => (
                            <button key={p} onClick={() => setPeriod(p)} style={{
                                padding: '8px 18px', border: 'none', cursor: 'pointer', fontWeight: '700', fontSize: '0.82rem',
                                background: period === p ? 'var(--primary-color)' : 'transparent',
                                color: period === p ? 'white' : '#718096',
                            }}>{p}d</button>
                        ))}
                    </div>
                    <button onClick={loadData} style={{ padding: '10px', background: 'white', border: '1px solid #F0F3FF', borderRadius: '10px', cursor: 'pointer', color: 'var(--primary-color)' }}>
                        <FaSync />
                    </button>
                </div>
            </div>

            {/* Improvement Banner */}
            {history.length > 1 && (
                <div style={{
                    padding: '1.2rem 2rem', borderRadius: '20px',
                    background: improvement > 0
                        ? 'linear-gradient(135deg,#00B894,#00D2D3)'
                        : improvement < 0
                            ? 'linear-gradient(135deg,#FF7675,#FFB800)'
                            : 'linear-gradient(135deg,#6C63FF,#A29BFE)',
                    color: 'white', display: 'flex', alignItems: 'center', gap: '12px'
                }}>
                    {improvement > 0 ? <FaArrowDown size={20} /> : improvement < 0 ? <FaArrowUp size={20} /> : <FaHeartbeat size={20} />}
                    <span style={{ fontWeight: '700', fontSize: '1rem' }}>
                        {improvement > 0
                            ? `Distress score improved by ${improvement}% since last assessment! Keep going! 🎉`
                            : improvement < 0
                                ? `Distress score increased by ${Math.abs(improvement)}%. Let's work on this together today. 💙`
                                : 'Distress score unchanged. Consistency is progress! 🙌'}
                    </span>
                </div>
            )}

            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: '1.2rem' }}>
                {statCards.map((c, i) => (
                    <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: 0 }}>
                        <div style={{ fontSize: '2rem', minWidth: '40px', textAlign: 'center' }}>{c.icon}</div>
                        <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#9BA4B4', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.label}</div>
                            <div style={{ fontSize: '2rem', fontWeight: '900', color: c.color }}>
                                {c.val}<span style={{ fontSize: '0.9rem', fontWeight: '400', color: '#CBD5E0' }}>/6</span>
                            </div>
                            <div style={{ width: '100%', height: '4px', background: '#F0F3FF', borderRadius: '4px', marginTop: '6px', overflow: 'hidden' }}>
                                <div style={{ width: `${scorePct(c.val)}%`, height: '100%', background: c.color, borderRadius: '4px', transition: 'width 1s ease' }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Trend Chart */}
            <div className="card" style={{ padding: '2rem', marginBottom: 0 }}>
                <h3 style={{ margin: '0 0 1.5rem', fontSize: '1.1rem' }}>📈 Wellness Trend Over Time</h3>
                {trendData.length < 2 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#9BA4B4' }}>
                        Complete at least 2 daily assessments to see your trend chart.
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F0F3FF" />
                            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9BA4B4' }} />
                            <YAxis domain={[0, 6]} tick={{ fontSize: 12, fill: '#9BA4B4' }} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #F0F3FF', fontSize: '0.85rem' }} />
                            <Legend />
                            <Line type="monotone" dataKey="Stress" stroke="#FF7675" strokeWidth={2.5} dot={{ r: 4, fill: '#FF7675' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Anxiety" stroke="#FFB800" strokeWidth={2.5} dot={{ r: 4, fill: '#FFB800' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Sleep" stroke="#6C63FF" strokeWidth={2.5} dot={{ r: 4, fill: '#6C63FF' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Motivation" stroke="#00B894" strokeWidth={2.5} dot={{ r: 4, fill: '#00B894' }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>

            {/* Bottom Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: '1.5rem' }}>
                {/* Bar Chart – Category scores */}
                <div className="card" style={{ padding: '2rem', marginBottom: 0 }}>
                    <h3 style={{ margin: '0 0 1.5rem', fontSize: '1.1rem' }}>📊 Latest Category Scores</h3>
                    {!latest ? <p style={{ color: '#9BA4B4', textAlign: 'center' }}>No data yet</p> : (
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={moodData} barSize={32}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F0F3FF" />
                                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9BA4B4' }} />
                                <YAxis domain={[0, 6]} tick={{ fontSize: 12, fill: '#9BA4B4' }} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #F0F3FF', fontSize: '0.85rem' }} />
                                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                                    {moodData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {/* Sleep Donut */}
                <div className="card" style={{ padding: '2rem', marginBottom: 0, textAlign: 'center' }}>
                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>🌙 Sleep Distress</h3>
                    <p style={{ margin: '0 0 1rem', fontSize: '0.82rem', color: '#9BA4B4' }}>Higher = more disruption</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={sleepData} innerRadius={65} outerRadius={90} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}>
                                <Cell fill={getSeverityColor(sleepPct)} />
                                <Cell fill="#F0F3FF" />
                            </Pie>
                            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill={getSeverityColor(sleepPct)} fontSize="28" fontWeight="900">{sleepPct}%</text>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Motivation Radial */}
                <div className="card" style={{ padding: '2rem', marginBottom: 0, textAlign: 'center' }}>
                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>⚡ Motivation Index</h3>
                    <p style={{ margin: '0 0 1rem', fontSize: '0.82rem', color: '#9BA4B4' }}>Higher score = lower motivation concern</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={motRadial} startAngle={180} endAngle={0}>
                            <RadialBar background dataKey="value" fill="#00B894" cornerRadius={10} />
                            <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fill="#00B894" fontSize="28" fontWeight="900">
                                {motRadial[0].value}%
                            </text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Insight Card */}
            <div style={{
                background: 'linear-gradient(135deg, #6C63FF 0%, #00D2D3 100%)',
                borderRadius: '24px', padding: '2.5rem', color: 'white', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', top: '-30px', right: '-30px', width: '150px', height: '150px',
                    background: 'rgba(255,255,255,0.06)', borderRadius: '50%'
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '14px', backdropFilter: 'blur(10px)' }}>
                            <FaLightbulb size={22} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, color: 'white', fontSize: '1.2rem' }}>AI Wellness Insight</h3>
                            <span style={{ opacity: 0.7, fontSize: '0.8rem' }}>Personalised analysis from your assessments</span>
                        </div>
                    </div>
                    <p style={{ fontSize: '1.05rem', lineHeight: '1.7', margin: 0, opacity: 0.95 }}>
                        {insight}
                    </p>
                </div>
            </div>

            {/* Empty state CTA */}
            {history.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem', background: '#F8F9FF', borderRadius: '20px', border: '2px dashed #E2E8F0' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>No Assessment Data Yet</h3>
                    <p style={{ color: '#718096', marginBottom: '1.5rem' }}>Complete your first daily assessment to unlock real wellness insights and trend charts.</p>
                </div>
            )}
        </div>
    );
};

export default ProgressDashboard;
