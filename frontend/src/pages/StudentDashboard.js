import { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' },
    nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
    navBrand: { fontWeight: 700, fontSize: '1.1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 },
    navRight: { display: 'flex', alignItems: 'center', gap: 12 },
    navUser: { fontSize: '0.875rem', color: '#64748b' },
    logoutBtn: { padding: '7px 16px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 7, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' },
    body: { maxWidth: 900, margin: '0 auto', padding: '28px 20px' },
    pageTitle: { fontSize: '1.4rem', fontWeight: 700, color: '#1e293b', marginBottom: 6 },
    pageSub: { color: '#64748b', fontSize: '0.9rem', marginBottom: 24 },
    section: { background: '#fff', borderRadius: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden', marginBottom: 24 },
    sectionHead: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#1e293b', fontSize: '0.95rem' },
    enrolledCard: { padding: '14px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', transition: 'background 0.2s' },
    enrolledIcon: { width: 38, height: 38, background: '#ede9fe', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 },
    enrolledTitle: { fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' },
    emptyState: { padding: '36px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16, padding: 20 },
    courseCard: { border: '1.5px solid #e2e8f0', borderRadius: 10, padding: 16, transition: 'border-color 0.2s, box-shadow 0.2s', cursor: 'default' },
    courseTitle: { fontWeight: 600, color: '#1e293b', fontSize: '0.9rem', marginBottom: 4 },
    courseDesc: { color: '#64748b', fontSize: '0.82rem', marginBottom: 12, lineHeight: 1.5 },
    courseFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    price: { fontWeight: 700, color: '#10b981', fontSize: '0.9rem' },
    enrollBtn: { padding: '6px 14px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' },
};

export default function StudentDashboard() {
    const { user, logout } = useAuth();
    const [enrollments, setEnrollments] = useState([]);
    const [allCourses, setAllCourses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        API.get('/enroll/my-courses').then(res => setEnrollments(res.data)).catch(() => {});
        API.get('/courses').then(res => setAllCourses(res.data)).catch(() => {});
    }, []);

    const enroll = async (courseId) => {
        try {
            await API.post('/enroll', { courseId });
            const res = await API.get('/enroll/my-courses');
            setEnrollments(res.data);
        } catch (err) {
            alert(err.response?.data?.message || 'Enrollment failed');
        }
    };

    const enrolledIds = new Set(enrollments.map(e => e.course?._id));

    return (
        <div style={S.page}>
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal <span style={{ fontWeight: 400, color: '#94a3b8', fontSize: '0.85rem' }}>Student</span></div>
                <div style={S.navRight}>
                    <span style={S.navUser}>👤 {user?.name}</span>
                    <button style={S.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>Logout</button>
                </div>
            </nav>

            <div style={S.body}>
                <h1 style={S.pageTitle}>Student Dashboard</h1>
                <p style={S.pageSub}>Welcome back, {user?.name}! Continue your learning journey.</p>

                {/* My Enrolled Courses */}
                <div style={S.section}>
                    <div style={S.sectionHead}>My Enrolled Courses ({enrollments.length})</div>
                    {enrollments.length === 0 ? (
                        <div style={S.emptyState}>You haven't enrolled in any courses yet. Browse below to get started!</div>
                    ) : enrollments.map(e => (
                        <div key={e._id} style={S.enrolledCard} onClick={() => navigate(`/courses/${e.course?._id}`)}
                            onMouseEnter={(ev) => ev.currentTarget.style.background = '#f8fafc'}
                            onMouseLeave={(ev) => ev.currentTarget.style.background = 'transparent'}>
                            <div style={S.enrolledIcon}>📖</div>
                            <div style={{ flex: 1 }}>
                                <div style={S.enrolledTitle}>{e.course?.title || 'Course'}</div>
                                <div style={{ fontSize: '0.8rem', color: '#6366f1', marginTop: 4 }}>Click to view lessons →</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Browse All Courses */}
                <div style={S.section}>
                    <div style={S.sectionHead}>Browse All Courses ({allCourses.length})</div>
                    {allCourses.length === 0 ? (
                        <div style={S.emptyState}>No courses available yet. Check back soon!</div>
                    ) : (
                        <div style={S.grid}>
                            {allCourses.map(c => (
                                <div key={c._id} style={S.courseCard}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(99,102,241,0.12)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}>
                                    <div style={S.courseTitle}>{c.title}</div>
                                    <div style={S.courseDesc}>{c.description || 'No description available'}</div>
                                    <div style={S.courseFooter}>
                                        <span style={S.price}>{c.price === 0 ? 'Free' : `$${c.price}`}</span>
                                        {enrolledIds.has(c._id) ? (
                                            <button style={{...S.enrollBtn, background: '#10b981'}} onClick={() => navigate(`/courses/${c._id}`)}>View Course</button>
                                        ) : (
                                            <button style={S.enrollBtn} onClick={() => enroll(c._id)}>Enroll</button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}