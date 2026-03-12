import React, { useState, useRef, useCallback } from 'react';
import { FaHeart, FaChevronLeft, FaChevronRight, FaTimes, FaCamera, FaUpload, FaTrash, FaDownload } from 'react-icons/fa';

const NATURE_PHOTOS = [
    { id: 'n1', category: 'Forest', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80', quote: 'In every walk with nature, one receives far more than he seeks.' },
    { id: 'n2', category: 'Ocean', url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80', quote: 'The ocean stirs the heart, inspires the imagination, and brings eternal joy.' },
    { id: 'n3', category: 'Sunrise', url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80', quote: 'Every sunrise is an invitation to brighten someone\'s day.' },
    { id: 'n4', category: 'Mountain', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', quote: 'The mountains are calling and I must go.' },
    { id: 'n5', category: 'Flowers', url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80', quote: 'Where flowers bloom, so does hope.' },
    { id: 'n6', category: 'Waterfall', url: 'https://images.unsplash.com/photo-1546614042-7df3c24c9e5d?auto=format&fit=crop&w=1200&q=80', quote: 'Go with the flow — like water, carve your path.' },
    { id: 'n7', category: 'Desert', url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80', quote: 'Even deserts bloom after rain. So will you.' },
    { id: 'n8', category: 'Autumn', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80', quote: 'Change is beautiful when we choose to see it.' },
    { id: 'n9', category: 'Lagoon', url: 'https://images.unsplash.com/photo-1516815231560-8f41ec531527?auto=format&fit=crop&w=1200&q=80', quote: 'Still waters run deep — find your calm.' },
    { id: 'n10', category: 'Wildlife', url: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=80', quote: 'Look deep into nature and you will understand everything.' },
    { id: 'n11', category: 'Aurora', url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80', quote: 'Like the aurora, you are full of color and wonder.' },
    { id: 'n12', category: 'Valley', url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80', quote: 'The valley teaches us that beauty lives in the low places too.' },
];

const HobbyPhotography = () => {
    const [userPhotos, setUserPhotos] = useState([]);
    const [selected, setSelected] = useState(null);
    const [preview, setPreview] = useState(null); // { url, quote, category }
    const [liked, setLiked] = useState({});
    const [dragOver, setDragOver] = useState(false);
    const [filter, setFilter] = useState('All');
    const [lightboxIdx, setLightboxIdx] = useState(0);
    const [lightboxSrc, setLightboxSrc] = useState('nature'); // 'nature' | 'user'
    const fileRef = useRef(null);

    const allPhotos = [...NATURE_PHOTOS];
    const uniqueCategories = ['All', ...new Set(NATURE_PHOTOS.map(p => p.category))];
    const filtered = filter === 'All' ? NATURE_PHOTOS : NATURE_PHOTOS.filter(p => p.category === filter);

    /* ── Upload helpers ── */
    const processFiles = useCallback((files) => {
        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                setUserPhotos(prev => [...prev, {
                    id: `u_${Date.now()}_${Math.random()}`,
                    url: e.target.result,
                    category: 'My Photos',
                    quote: 'A moment captured is a feeling preserved forever. 📸',
                    name: file.name,
                }]);
            };
            reader.readAsDataURL(file);
        });
    }, []);

    const onFileChange = (e) => processFiles(e.target.files);

    const onDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        processFiles(e.dataTransfer.files);
    };

    const deleteUserPhoto = (e, id) => {
        e.stopPropagation();
        setUserPhotos(prev => prev.filter(p => p.id !== id));
    };

    const downloadPhoto = (url, name = 'photo') => {
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
    };

    const openNature = (idx) => {
        setLightboxIdx(idx);
        setPreview(NATURE_PHOTOS[idx]);
        setLightboxSrc('nature');
    };

    const openUser = (idx) => {
        setLightboxIdx(idx);
        setPreview(userPhotos[idx]);
        setLightboxSrc('user');
    };

    const navLightbox = (dir) => {
        const arr = lightboxSrc === 'nature' ? filtered : userPhotos;
        const next = (lightboxIdx + dir + arr.length) % arr.length;
        setLightboxIdx(next);
        setPreview(arr[next]);
    };

    return (
        <div style={{ padding: '1rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid #F0F3FF', paddingBottom: '1.5rem' }}>
                <div style={{ background: 'linear-gradient(135deg,#00B894,#00D2D3)', padding: '14px', borderRadius: '16px', color: 'white' }}>
                    <FaCamera size={24} />
                </div>
                <div>
                    <h3 style={{ margin: 0, fontSize: '1.6rem', color: '#1A202C' }}>Mindful Lens 📷</h3>
                    <p style={{ margin: 0, color: '#718096', fontSize: '0.95rem' }}>
                        Explore calming photography & upload your own memories.
                    </p>
                </div>
            </div>

            {/* Upload Drop Zone */}
            <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => fileRef.current.click()}
                style={{
                    border: `2px dashed ${dragOver ? 'var(--primary-color)' : '#CBD5E0'}`,
                    borderRadius: '20px',
                    padding: '2.5rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: dragOver ? 'rgba(108,99,255,0.04)' : 'white',
                    transition: 'all 0.3s ease',
                }}>
                <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={onFileChange} />
                <FaUpload size={32} style={{ color: dragOver ? 'var(--primary-color)' : '#CBD5E0', marginBottom: '1rem' }} />
                <h4 style={{ margin: '0 0 0.5rem', color: dragOver ? 'var(--primary-color)' : '#2D3748' }}>
                    {dragOver ? 'Drop to upload 🎉' : 'Upload Your Photos'}
                </h4>
                <p style={{ margin: 0, color: '#718096', fontSize: '0.9rem' }}>
                    Drag & drop photos here or <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>click to browse</span>
                </p>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: '#A0AEC0' }}>JPG, PNG, WEBP • Multiple supported</p>
            </div>

            {/* User Gallery */}
            {userPhotos.length > 0 && (
                <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        📁 My Gallery <span style={{ fontSize: '0.8rem', color: '#9BA4B4', fontWeight: '400' }}>({userPhotos.length} photos)</span>
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))', gap: '1rem' }}>
                        {userPhotos.map((photo, idx) => (
                            <div key={photo.id} style={{
                                position: 'relative', borderRadius: '18px', overflow: 'hidden',
                                aspectRatio: '4/3', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                                border: '1px solid #EDF2F7', transition: 'all 0.3s ease'
                            }}
                                onClick={() => openUser(idx)}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.15)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}>
                                <img src={photo.url} alt="User photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{
                                    position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)',
                                    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '12px'
                                }}>
                                    <span style={{ color: 'white', fontSize: '0.72rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        My Photo
                                    </span>
                                    <button onClick={e => deleteUserPhoto(e, photo.id)}
                                        style={{
                                            background: 'rgba(255,118,117,0.9)', border: 'none', borderRadius: '50%',
                                            width: '28px', height: '28px', color: 'white', cursor: 'pointer', padding: 0,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem'
                                        }}>
                                        <FaTrash size={10} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Nature Gallery */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>🌿 Calming Nature Gallery</h4>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {uniqueCategories.map(cat => (
                            <button key={cat} onClick={() => setFilter(cat)} style={{
                                padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer',
                                background: filter === cat ? 'var(--primary-color)' : 'white',
                                color: filter === cat ? 'white' : '#718096',
                                border: filter === cat ? 'none' : '1px solid #E2E8F0',
                            }}>{cat}</button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: '1.5rem' }}>
                    {filtered.map((photo, idx) => (
                        <div key={photo.id} onClick={() => openNature(filtered.indexOf(photo))}
                            style={{
                                position: 'relative', borderRadius: '22px', overflow: 'hidden',
                                cursor: 'pointer', aspectRatio: '4/3', boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                                transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)', border: '1px solid #EDF2F7'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)'; }}>
                            <img src={photo.url} alt={photo.category}
                                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80'; }}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                onMouseEnter={e => e.target.style.transform = 'scale(1.07)'}
                                onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                            <div style={{
                                position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)',
                                display: 'flex', alignItems: 'flex-end', padding: '18px'
                            }}>
                                <div>
                                    <span style={{
                                        background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px',
                                        fontSize: '0.72rem', backdropFilter: 'blur(5px)', textTransform: 'uppercase',
                                        fontWeight: '700', letterSpacing: '1px', color: 'white'
                                    }}>
                                        {photo.category}
                                    </span>
                                    <button onClick={e => { e.stopPropagation(); setLiked(prev => ({ ...prev, [photo.id]: !prev[photo.id] })); }}
                                        style={{
                                            marginLeft: '8px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
                                            width: '30px', height: '30px', color: liked[photo.id] ? '#FF7675' : 'white',
                                            cursor: 'pointer', backdropFilter: 'blur(5px)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                        <FaHeart size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {preview && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.95)',
                    backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', animation: 'zoomIn 0.25s ease-out'
                }}>
                    <button onClick={() => setPreview(null)} style={{
                        position: 'absolute', top: '30px', right: '30px',
                        background: 'white', border: 'none', width: '48px', height: '48px', borderRadius: '50%',
                        cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <FaTimes size={18} />
                    </button>
                    <button onClick={() => navLightbox(-1)} style={{
                        position: 'absolute', left: '30px',
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white',
                        width: '54px', height: '54px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <FaChevronLeft size={22} />
                    </button>

                    <div style={{ maxWidth: '90%', textAlign: 'center' }}>
                        <img src={preview.url} alt={preview.category || 'Photo'}
                            style={{ maxHeight: '70vh', borderRadius: '24px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', marginBottom: '1.8rem', maxWidth: '100%', objectFit: 'contain' }} />
                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', fontStyle: 'italic', fontWeight: '300', marginBottom: '1.5rem' }}>
                            "{preview.quote}"
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={() => setLiked(p => ({ ...p, [preview.id]: !p[preview.id] }))} style={{
                                padding: '12px 30px', borderRadius: '30px',
                                background: liked[preview.id] ? '#FF7675' : 'rgba(255,255,255,0.15)',
                                color: 'white', border: '1px solid rgba(255,255,255,0.3)',
                                fontWeight: '700', fontSize: '1rem', cursor: 'pointer',
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                backdropFilter: 'blur(10px)'
                            }}>
                                <FaHeart /> {liked[preview.id] ? 'Saved to Favourites' : 'Save to Favourites'}
                            </button>
                            {lightboxSrc === 'user' && (
                                <button onClick={() => downloadPhoto(preview.url, preview.name)} style={{
                                    padding: '12px 30px', borderRadius: '30px',
                                    background: 'rgba(255,255,255,0.15)', color: 'white',
                                    border: '1px solid rgba(255,255,255,0.3)', fontWeight: '700',
                                    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px'
                                }}>
                                    <FaDownload /> Download
                                </button>
                            )}
                        </div>
                    </div>

                    <button onClick={() => navLightbox(1)} style={{
                        position: 'absolute', right: '30px',
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white',
                        width: '54px', height: '54px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <FaChevronRight size={22} />
                    </button>
                </div>
            )}

            <style>{`@keyframes zoomIn { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }`}</style>
        </div>
    );
};

export default HobbyPhotography;
