import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' },
    nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
    navBrand: { fontWeight: 700, fontSize: '1.1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 },
    navActions: { display: 'flex', gap: 10 },
    navBtn: (primary) => ({ padding: '7px 18px', background: primary ? '#6366f1' : 'transparent', color: primary ? '#fff' : '#64748b', border: primary ? 'none' : '1.5px solid #e2e8f0', borderRadius: 7, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }),
    body: { maxWidth: 1100, margin: '0 auto', padding: '36px 20px' },
    heroRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
    pageTitle: { fontSize: '1.6rem', fontWeight: 700, color: '#1e293b' },
    pageSub: { color: '#64748b', fontSize: '0.9rem', marginTop: 4 },
    countBadge: { background: '#ede9fe', color: '#6366f1', padding: '4px 14px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 700 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 },
    card: { background: '#fff', borderRadius: 14, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden', border: '1.5px solid #e2e8f0', transition: 'transform 0.18s, box-shadow 0.18s, border-color 0.18s' },
    cardImg: { background: 'linear-gradient(135deg, #6366f1, #818cf8)', height: 8, width: '100%' },
    cardBody: { padding: '18px 20px' },
    cardIcon: { width: 42, height: 42, background: '#ede9fe', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', marginBottom: 12 },
    cardTitle: { fontWeight: 700, color: '#1e293b', fontSize: '1rem', marginBottom: 6 },
    cardDesc: { color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 14 },
    cardTag: { display: 'inline-block', background: '#f0fdf4', color: '#16a34a', padding: '2px 10px', borderRadius: 20, fontSize: '0.76rem', fontWeight: 600, marginBottom: 14 },
    cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid #f1f5f9' },
    price: (free) => ({ fontWeight: 700, fontSize: '1rem', color: free ? '#10b981' : '#1e293b' }),
    enrollBtn: { padding: '7px 18px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 7, fontSize: '0.83rem', fontWeight: 600, cursor: 'pointer' },
    emptyWrap: { textAlign: 'center', padding: '80px 20px' },
    emptyIcon: { fontSize: '3.5rem', marginBottom: 16 },
    emptyTitle: { fontSize: '1.2rem', fontWeight: 700, color: '#334155', marginBottom: 8 },
    emptySub: { color: '#94a3b8', fontSize: '0.9rem', marginBottom: 24 },
    emptyBtn: { padding: '10px 26px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' },
    loadWrap: { textAlign: 'center', padding: '80px 20px', color: '#64748b', fontSize: '1rem' },
    errorWrap: { textAlign: 'center', padding: '80px 20px' },
    errorText: { color: '#ef4444', marginBottom: 20, fontWeight: 500 },
    backBtn: { padding: '9px 22px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: 7, fontWeight: 600, cursor: 'pointer' },
};

export default function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        API.get('/courses')
            .then(res => { setCourses(res.data); setLoading(false); })
            .catch(() => { setError('Failed to load courses. Please make sure the backend server is running.'); setLoading(false); });
    }, []);

    return (
        <div style={S.page}>
            {/* Navbar */}
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal</div>
                <div style={S.navActions}>
                    <button style={S.navBtn(false)} onClick={() => navigate('/')}>Home</button>
                    <button style={S.navBtn(false)} onClick={() => navigate('/login')}>Sign In</button>
                    <button style={S.navBtn(true)} onClick={() => navigate('/register')}>Get Started</button>
                </div>
            </nav>

            <div style={S.body}>
                {/* Header */}
                <div style={S.heroRow}>
                    <div>
                        <h1 style={S.pageTitle}>All Courses</h1>
                        <p style={S.pageSub}>Explore our catalog and start learning today</p>
                    </div>
                    {!loading && !error && (
                        <span style={S.countBadge}>{courses.length} {courses.length === 1 ? 'Course' : 'Courses'}</span>
                    )}
                </div>

                {/* Loading */}
                {loading && <div style={S.loadWrap}>⏳ Loading courses...</div>}

                {/* Error */}
                {error && (
                    <div style={S.errorWrap}>
                        <p style={S.errorText}>{error}</p>
                        <button style={S.backBtn} onClick={() => navigate('/')}>← Back to Home</button>
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && courses.length === 0 && (
                    <div style={S.emptyWrap}>
                        <div style={S.emptyIcon}>📭</div>
                        <h3 style={S.emptyTitle}>No courses available yet</h3>
                        <p style={S.emptySub}>An instructor can log in and add courses to the platform.</p>
                        <button style={S.emptyBtn} onClick={() => navigate('/login')}>Sign In as Instructor</button>
                    </div>
                )}

                {/* Course Grid */}
                {!loading && !error && courses.length > 0 && (
                    <div style={S.grid}>
                        {courses.map(c => (
                            <div key={c._id} style={S.card}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.13)'; e.currentTarget.style.borderColor = '#a5b4fc'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.07)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}>
                                <div style={S.cardImg} />
                                <div style={S.cardBody}>
                                    <div style={S.cardIcon}>📖</div>
                                    <div style={S.cardTitle}>{c.title}</div>
                                    <div style={S.cardDesc}>{c.description || 'No description available.'}</div>
                                    {c.category && <div style={S.cardTag}>{c.category}</div>}
                                    <div style={S.cardFooter}>
                                        <span style={S.price(c.price === 0)}>{c.price === 0 ? 'Free' : `$${c.price}`}</span>
                                        <button style={S.enrollBtn} onClick={() => navigate(`/courses/${c._id}`)}
                                            onMouseEnter={e => e.target.style.background = '#4f46e5'}
                                            onMouseLeave={e => e.target.style.background = '#6366f1'}>
                                            View Course
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}