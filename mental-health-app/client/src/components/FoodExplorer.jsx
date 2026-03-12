import { useState, useEffect, useRef, useCallback } from 'react';
import {
    FaSearch, FaHeart, FaTimes, FaAppleAlt, FaFire,
    FaChevronRight, FaInfoCircle
} from 'react-icons/fa';

/* ──────────────────────────────────────────────
   MOOD → FOOD RECOMMENDATIONS
────────────────────────────────────────────── */
const MOOD_FOODS = {
    'Stress Relief': {
        emoji: '😌',
        color: '#6C63FF',
        gradient: 'linear-gradient(135deg,#6C63FF,#A29BFE)',
        foods: ['dark chocolate', 'blueberries', 'chamomile tea', 'oatmeal', 'avocado',
            'almonds', 'green tea', 'salmon', 'spinach', 'turmeric'],
    },
    'Anxiety Calm': {
        emoji: '🌿',
        color: '#00B894',
        gradient: 'linear-gradient(135deg,#00B894,#00D2D3)',
        foods: ['magnesium foods', 'banana', 'pumpkin seeds', 'yogurt', 'kale',
            'brazil nuts', 'asparagus', 'turkey', 'eggs', 'orange'],
    },
    'Mood Boost': {
        emoji: '😊',
        color: '#FFB800',
        gradient: 'linear-gradient(135deg,#FFB800,#FDCB6E)',
        foods: ['banana', 'walnuts', 'lentils', 'cheese', 'tofu',
            'pineapple', 'dark leafy greens', 'flaxseeds', 'berries', 'coffee'],
    },
    'Better Sleep': {
        emoji: '🌙',
        color: '#4834D4',
        gradient: 'linear-gradient(135deg,#4834D4,#6C63FF)',
        foods: ['cherry juice', 'kiwi', 'almonds', 'warm milk', 'turkey',
            'jasmine rice', 'herbal tea', 'honey', 'banana', 'oatmeal'],
    },
    'Energy Boost': {
        emoji: '⚡',
        color: '#FF7675',
        gradient: 'linear-gradient(135deg,#FF7675,#FFEAA7)',
        foods: ['banana', 'sweet potato', 'quinoa', 'eggs', 'apple',
            'brown rice', 'lentils', 'dates', 'coconut water', 'chia seeds'],
    },
};

const QUICK_TAGS = [
    '🍎 Apple', '🥑 Avocado', '🍌 Banana', '🥦 Broccoli', '🥕 Carrot',
    '🍫 Dark Chocolate', '🥚 Egg', '🐟 Salmon', '🫐 Blueberries', '🥗 Spinach',
    '🍠 Sweet Potato', '🧀 Cheese', '🥜 Almonds', '🫚 Olive Oil', '🍵 Green Tea',
];

/* ──────────────────────────────────────────────
   NUTRITION BAR COMPONENT
────────────────────────────────────────────── */
const NutrientBar = ({ label, value, unit, max, color }) => {
    const pct = Math.min(100, ((value || 0) / max) * 100);
    return (
        <div style={{ marginBottom: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#4A5568' }}>{label}</span>
                <span style={{ fontSize: '0.8rem', color: '#718096' }}>
                    {value !== undefined ? `${Math.round(value * 10) / 10} ${unit}` : 'N/A'}
                </span>
            </div>
            <div style={{ height: '6px', background: '#EDF2F7', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{
                    width: `${pct}%`, height: '100%', background: color,
                    borderRadius: '6px', transition: 'width 0.8s ease'
                }} />
            </div>
        </div>
    );
};

/* ──────────────────────────────────────────────
   FOOD CARD COMPONENT
────────────────────────────────────────────── */
const FoodCard = ({ product, onOpen, onToggleFav, isFav }) => {
    const name = product.product_name || product.product_name_en || 'Unknown Food';
    const brand = product.brands || '';
    const cal = product.nutriments?.['energy-kcal_100g'] || product.nutriments?.['energy-kcal'] || null;
    const imgUrl = product.image_front_small_url || product.image_small_url || product.image_url;
    const grade = (product.nutriscore_grade || '').toUpperCase();
    const gradeColor = { A: '#00B894', B: '#00D2D3', C: '#FFB800', D: '#FF7675', E: '#E17055' };

    return (
        <div style={{
            background: 'white', borderRadius: '20px', overflow: 'hidden',
            border: '1px solid #EDF2F7', transition: 'all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)',
            cursor: 'pointer', display: 'flex', flexDirection: 'column',
            boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.10)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.04)'; }}>
            {/* Image */}
            <div style={{
                height: '160px', background: 'linear-gradient(135deg,#F7FAFC,#EDF2F7)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden', position: 'relative'
            }}>
                {imgUrl ? (
                    <img src={imgUrl} alt={name}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }}
                        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                ) : null}
                <div style={{ fontSize: '3rem', display: imgUrl ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>🍽️</div>
                {/* Nutri-score badge */}
                {grade && (
                    <div style={{
                        position: 'absolute', top: '10px', left: '10px',
                        background: gradeColor[grade] || '#CBD5E0',
                        color: 'white', borderRadius: '8px', padding: '2px 8px',
                        fontSize: '0.72rem', fontWeight: '900', letterSpacing: '1px'
                    }}>
                        Nutri-{grade}
                    </div>
                )}
                {/* Fav heart */}
                <button onClick={e => { e.stopPropagation(); onToggleFav(); }}
                    style={{
                        position: 'absolute', top: '10px', right: '10px',
                        background: isFav ? '#FF7675' : 'rgba(255,255,255,0.9)',
                        border: 'none', borderRadius: '50%', width: '32px', height: '32px',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)', transition: 'all 0.2s'
                    }}>
                    <FaHeart size={13} color={isFav ? 'white' : '#CBD5E0'} />
                </button>
            </div>

            {/* Info */}
            <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h4 style={{
                    fontSize: '0.95rem', fontWeight: '700', color: '#2D3748', margin: '0 0 4px',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                }} title={name}>{name}</h4>
                {brand && <p style={{ fontSize: '0.78rem', color: '#9BA4B4', margin: '0 0 12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{brand}</p>}
                {cal !== null && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: '0 0 12px' }}>
                        <FaFire size={12} color="#FF7675" />
                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#FF7675' }}>{Math.round(cal)} kcal</span>
                        <span style={{ fontSize: '0.75rem', color: '#9BA4B4' }}>/ 100g</span>
                    </div>
                )}
                <button onClick={() => onOpen(product)} style={{
                    marginTop: 'auto', background: 'linear-gradient(135deg, #6C63FF, #A29BFE)',
                    color: 'white', border: 'none', borderRadius: '12px', padding: '9px 14px',
                    cursor: 'pointer', fontSize: '0.82rem', fontWeight: '700',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                }}>
                    <FaInfoCircle size={12} /> Full Nutrition
                </button>
            </div>
        </div>
    );
};

/* ──────────────────────────────────────────────
   NUTRITION DETAIL MODAL
────────────────────────────────────────────── */
const NutritionModal = ({ product, onClose, onToggleFav, isFav }) => {
    const n = product.nutriments || {};
    const name = product.product_name || product.product_name_en || 'Food Item';

    const nutrients = [
        { label: 'Calories', value: n['energy-kcal_100g'] || n['energy-kcal'], unit: 'kcal', max: 900, color: '#FF7675' },
        { label: 'Protein', value: n.proteins_100g || n.proteins, unit: 'g', max: 50, color: '#6C63FF' },
        { label: 'Carbs', value: n.carbohydrates_100g || n.carbohydrates, unit: 'g', max: 150, color: '#FFB800' },
        { label: 'Fat', value: n.fat_100g || n.fat, unit: 'g', max: 100, color: '#00D2D3' },
        { label: 'Fibre', value: n.fiber_100g || n.fiber, unit: 'g', max: 30, color: '#00B894' },
        { label: 'Sugar', value: n.sugars_100g || n.sugars, unit: 'g', max: 100, color: '#FDCB6E' },
        { label: 'Salt', value: n.salt_100g || n.salt, unit: 'g', max: 6, color: '#E17055' },
    ];

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 3000, background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: '1rem', animation: 'zoomIn 0.25s ease-out'
        }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{
                background: 'white', borderRadius: '28px', width: '100%', maxWidth: '540px',
                maxHeight: '90vh', overflow: 'auto', boxShadow: '0 30px 80px rgba(0,0,0,0.3)'
            }}>
                {/* Header */}
                <div style={{ background: 'linear-gradient(135deg,#6C63FF,#A29BFE)', padding: '2rem', borderRadius: '28px 28px 0 0', color: 'white', position: 'relative' }}>
                    <button onClick={onClose} style={{
                        position: 'absolute', top: '16px', right: '16px',
                        background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
                        width: '34px', height: '34px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                    }}><FaTimes /></button>
                    {product.image_front_small_url && (
                        <img src={product.image_front_small_url} alt={name}
                            style={{
                                width: '90px', height: '90px', objectFit: 'contain', borderRadius: '16px',
                                background: 'rgba(255,255,255,0.2)', padding: '8px', marginBottom: '1rem'
                            }} />
                    )}
                    <h2 style={{ margin: '0 0 4px', color: 'white', fontSize: '1.4rem', paddingRight: '2rem' }}>{name}</h2>
                    {product.brands && <p style={{ opacity: 0.8, margin: 0, fontSize: '0.88rem' }}>{product.brands}</p>}
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                        {product.nutriscore_grade && (
                            <span style={{ background: 'rgba(255,255,255,0.25)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700' }}>
                                Nutri-{product.nutriscore_grade.toUpperCase()}
                            </span>
                        )}
                        <button onClick={onToggleFav} style={{
                            background: isFav ? '#FF7675' : 'rgba(255,255,255,0.25)', border: 'none',
                            borderRadius: '20px', padding: '4px 14px', cursor: 'pointer',
                            color: 'white', fontSize: '0.78rem', fontWeight: '700',
                            display: 'flex', alignItems: 'center', gap: '6px'
                        }}>
                            <FaHeart size={11} /> {isFav ? 'Saved' : 'Save'}
                        </button>
                    </div>
                </div>

                {/* Nutrients */}
                <div style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: '#2D3748', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Nutrition per 100g
                    </h3>
                    {nutrients.map((n, i) => <NutrientBar key={i} {...n} />)}

                    {/* Wellness tags */}
                    {product.categories_tags && product.categories_tags.length > 0 && (
                        <div style={{ marginTop: '2rem' }}>
                            <p style={{ fontSize: '0.78rem', fontWeight: '700', color: '#9BA4B4', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Categories</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                {product.categories_tags.slice(0, 8).map((tag, i) => (
                                    <span key={i} style={{ padding: '4px 10px', background: '#F0F3FF', borderRadius: '20px', fontSize: '0.72rem', color: '#6C63FF', fontWeight: '600' }}>
                                        {tag.replace('en:', '').replace(/-/g, ' ')}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

/* ──────────────────────────────────────────────
   MAIN FOOD EXPLORER
────────────────────────────────────────────── */
const FoodExplorer = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [hasMore, setHasMore] = useState(false);
    const [selectedFood, setSelFd] = useState(null);
    const [favorites, setFavs] = useState(() => JSON.parse(localStorage.getItem('fe_favs') || '[]'));
    const [activeMood, setMood] = useState(null);
    const [activeTab, setTab] = useState('search'); // 'search' | 'mood' | 'favorites'
    const PAGE_SIZE = 24;
    const inputRef = useRef(null);

    const saveFavs = (list) => { setFavs(list); localStorage.setItem('fe_favs', JSON.stringify(list)); };
    const toggleFav = (product) => {
        const id = product.id || product.code;
        const exists = favorites.find(f => (f.id || f.code) === id);
        if (exists) saveFavs(favorites.filter(f => (f.id || f.code) !== id));
        else saveFavs([product, ...favorites]);
    };
    const isFav = (product) => !!favorites.find(f => (f.id || f.code) === (product.id || product.code));

    /* ── Search via Open Food Facts API ───────── */
    const doSearch = useCallback(async (q, pg = 1, append = false) => {
        if (!q.trim()) return;
        setLoading(true);
        setError('');
        try {
            const url = `https://world.openfoodfacts.org/cgi/search.pl`
                + `?search_terms=${encodeURIComponent(q)}`
                + `&search_simple=1&action=process&json=1`
                + `&page=${pg}&page_size=${PAGE_SIZE}`
                + `&fields=product_name,product_name_en,brands,image_front_small_url,image_small_url,image_url,nutriments,nutriscore_grade,categories_tags,id,code`;
            const res = await fetch(url);
            if (!res.ok) throw new Error('Network error');
            const data = await res.json();
            const products = (data.products || []).filter(p => p.product_name || p.product_name_en);
            if (append) setResults(prev => [...prev, ...products]);
            else setResults(products);
            setTotal(data.count || 0);
            setHasMore(products.length === PAGE_SIZE);
            setPage(pg);
        } catch (e) {
            setError('Could not fetch food data. Please check your internet connection and try again.');
        }
        setLoading(false);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        setResults([]);
        doSearch(query, 1);
    };

    const loadMore = () => doSearch(query, page + 1, true);

    const quickSearch = (tag) => {
        const q = tag.replace(/^.+ /, ''); // strip emoji
        setQuery(q);
        setResults([]);
        doSearch(q, 1);
        setTab('search');
    };

    const moodSearch = (foodName) => {
        setQuery(foodName);
        setResults([]);
        doSearch(foodName, 1);
        setTab('search');
    };

    /* ── Render ────────────────────────────────── */
    return (
        <div className="fade-in" style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '14px', marginBottom: '1rem' }}>
                    <div style={{ background: 'linear-gradient(135deg,#00B894,#00D2D3)', padding: '16px', borderRadius: '20px', color: 'white' }}>
                        <FaAppleAlt size={26} />
                    </div>
                    <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: '800', background: 'linear-gradient(135deg,#00B894,#6C63FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Food Explorer
                    </h2>
                </div>
                <p style={{ color: '#718096', margin: 0, fontSize: '1rem' }}>
                    Search over <strong>3 million foods</strong> and discover their nutritional impact on your mind and mood.
                </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} style={{
                display: 'flex', background: 'white', borderRadius: '50px',
                padding: '6px 6px 6px 24px', boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                border: '2px solid #EDF2F7', transition: 'border-color 0.3s ease'
            }}
                onFocus={e => e.currentTarget.style.borderColor = '#6C63FF'}
                onBlur={e => e.currentTarget.style.borderColor = '#EDF2F7'}>
                <FaSearch size={16} style={{ color: '#CBD5E0', alignSelf: 'center', marginRight: '4px' }} />
                <input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)}
                    placeholder="Search any food (e.g. banana, oats, salmon, dark chocolate)…"
                    style={{
                        flex: 1, border: 'none', outline: 'none', background: 'transparent',
                        fontSize: '1rem', color: '#2D3748', margin: 0, padding: 0
                    }} />
                {query && (
                    <button type="button" onClick={() => { setQuery(''); setResults([]); }} style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: '#CBD5E0', padding: '0 8px'
                    }}><FaTimes /></button>
                )}
                <button type="submit" style={{
                    background: 'linear-gradient(135deg,#6C63FF,#A29BFE)', color: 'white', border: 'none',
                    borderRadius: '50px', padding: '0 28px', fontWeight: '700', fontSize: '0.9rem',
                    cursor: 'pointer', minHeight: '44px', letterSpacing: '0.5px'
                }}>Search</button>
            </form>

            {/* Quick Tags */}
            <div>
                <p style={{ fontSize: '0.78rem', fontWeight: '700', color: '#9BA4B4', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>Quick Search</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {QUICK_TAGS.map(tag => (
                        <button key={tag} onClick={() => quickSearch(tag)} style={{
                            padding: '8px 16px', borderRadius: '50px', background: 'white',
                            border: '1px solid #EDF2F7', color: '#4A5568', fontSize: '0.82rem',
                            fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#6C63FF'; e.currentTarget.style.color = '#6C63FF'; e.currentTarget.style.background = '#F0F3FF'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#EDF2F7'; e.currentTarget.style.color = '#4A5568'; e.currentTarget.style.background = 'white'; }}>
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '10px', borderBottom: '2px solid #EDF2F7', paddingBottom: '0' }}>
                {[
                    { id: 'search', label: '🔍 Search Results' },
                    { id: 'mood', label: '🧠 Mood Foods' },
                    { id: 'favorites', label: `❤️ Saved (${favorites.length})` },
                ].map(t => (
                    <button key={t.id} onClick={() => setTab(t.id)} style={{
                        background: 'transparent', border: 'none',
                        borderBottom: activeTab === t.id ? '3px solid #6C63FF' : '3px solid transparent',
                        color: activeTab === t.id ? '#6C63FF' : '#718096',
                        padding: '10px 18px', fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer',
                        marginBottom: '-2px', transition: 'all 0.2s'
                    }}>{t.label}</button>
                ))}
            </div>

            {/* ── SEARCH RESULTS TAB ── */}
            {activeTab === 'search' && (
                <div>
                    {error && (
                        <div style={{ background: '#FFF5F5', border: '1px solid #FED7D7', borderRadius: '16px', padding: '1.5rem', color: '#C53030', textAlign: 'center' }}>
                            ⚠️ {error}
                        </div>
                    )}
                    {!loading && results.length === 0 && !error && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#9BA4B4' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🥗</div>
                            <h3 style={{ color: '#2D3748' }}>Search for any food</h3>
                            <p>Try "apple", "quinoa", "dark chocolate", "salmon"…</p>
                        </div>
                    )}
                    {total > 0 && (
                        <p style={{ fontSize: '0.85rem', color: '#9BA4B4', marginBottom: '1rem' }}>
                            Showing {results.length} of <strong>{total.toLocaleString()}</strong> results for "<strong>{query}</strong>"
                        </p>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: '1.2rem' }}>
                        {results.map((p, i) => (
                            <FoodCard key={p.id || p.code || i} product={p}
                                onOpen={setSelFd}
                                onToggleFav={() => toggleFav(p)}
                                isFav={isFav(p)} />
                        ))}
                    </div>
                    {loading && (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#9BA4B4' }}>
                            <div style={{ width: '40px', height: '40px', border: '4px solid #EDF2F7', borderTopColor: '#6C63FF', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
                            Searching 3 million+ foods…
                        </div>
                    )}
                    {hasMore && !loading && (
                        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                            <button onClick={loadMore} style={{
                                background: 'linear-gradient(135deg,#6C63FF,#A29BFE)', color: 'white',
                                padding: '14px 40px', borderRadius: '50px', border: 'none', cursor: 'pointer',
                                fontWeight: '700', fontSize: '1rem', boxShadow: '0 8px 20px rgba(108,99,255,0.25)'
                            }}>
                                Load More Foods <FaChevronRight style={{ marginLeft: '6px' }} />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ── MOOD FOODS TAB ── */}
            {activeTab === 'mood' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <p style={{ color: '#718096', margin: 0 }}>Click a mood to explore foods scientifically linked to that emotional state.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.2rem' }}>
                        {Object.entries(MOOD_FOODS).map(([mood, info]) => (
                            <div key={mood} onClick={() => setMood(activeMood === mood ? null : mood)}
                                style={{
                                    borderRadius: '20px', overflow: 'hidden', cursor: 'pointer',
                                    border: activeMood === mood ? `2px solid ${info.color}` : '1px solid #EDF2F7',
                                    boxShadow: activeMood === mood ? `0 8px 24px ${info.color}30` : '0 4px 12px rgba(0,0,0,0.04)',
                                    transition: 'all 0.3s ease'
                                }}>
                                <div style={{ background: info.gradient, padding: '1.5rem', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{info.emoji}</div>
                                    <h3 style={{ margin: 0, color: 'white', fontSize: '1.1rem', fontWeight: '800' }}>{mood}</h3>
                                </div>
                                {activeMood === mood && (
                                    <div style={{ padding: '1rem', background: 'white', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        {info.foods.map(f => (
                                            <button key={f} onClick={e => { e.stopPropagation(); moodSearch(f); }} style={{
                                                background: `${info.color}12`, border: 'none', borderRadius: '10px',
                                                padding: '8px 14px', cursor: 'pointer', color: info.color,
                                                fontWeight: '600', fontSize: '0.85rem', textAlign: 'left',
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                transition: 'background 0.2s'
                                            }}
                                                onMouseEnter={e => e.currentTarget.style.background = `${info.color}25`}
                                                onMouseLeave={e => e.currentTarget.style.background = `${info.color}12`}>
                                                <span style={{ textTransform: 'capitalize' }}>🔍 {f}</span>
                                                <FaChevronRight size={10} />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── FAVORITES TAB ── */}
            {activeTab === 'favorites' && (
                <div>
                    {favorites.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#9BA4B4' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❤️</div>
                            <h3 style={{ color: '#2D3748' }}>No saved foods yet</h3>
                            <p>Click the heart on any food card to save it here.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: '1.2rem' }}>
                            {favorites.map((p, i) => (
                                <FoodCard key={p.id || p.code || i} product={p}
                                    onOpen={setSelFd}
                                    onToggleFav={() => toggleFav(p)}
                                    isFav={true} />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Nutrition Detail Modal */}
            {selectedFood && (
                <NutritionModal product={selectedFood} onClose={() => setSelFd(null)}
                    onToggleFav={() => toggleFav(selectedFood)} isFav={isFav(selectedFood)} />
            )}

            <style>{`
                @keyframes zoomIn { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
            `}</style>
        </div>
    );
};

export default FoodExplorer;
