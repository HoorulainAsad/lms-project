import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' },
    nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
    navBrand: { fontWeight: 700, fontSize: '1.1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 },
    navBtn: { padding: '7px 18px', background: 'transparent', color: '#64748b', border: '1.5px solid #e2e8f0', borderRadius: 7, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' },
    body: { maxWidth: 1000, margin: '0 auto', padding: '36px 20px' },
    hero: { background: '#1e293b', borderRadius: 16, padding: '40px 32px', color: '#fff', marginBottom: 30 },
    title: { fontSize: '2.2rem', fontWeight: 700, marginBottom: 12 },
    desc: { fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: 24, maxWidth: 600 },
    meta: { display: 'flex', gap: 20, fontSize: '0.9rem', color: '#cbd5e1', marginBottom: 24 },
    enrollBtn: { padding: '12px 32px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' },
    enrolledBtn: { padding: '12px 32px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'default' },
    section: { background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.05)', marginBottom: 24 },
    h2: { fontSize: '1.4rem', fontWeight: 700, color: '#1e293b', marginBottom: 16 },
    lessonList: { listStyle: 'none', padding: 0, margin: 0 },
    lessonItem: { padding: '16px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'flex-start', gap: 16 },
    lessonIcon: { width: 32, height: 32, background: '#ede9fe', color: '#6366f1', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, flexShrink: 0 },
    lessonTitle: { fontWeight: 600, color: '#334155', marginBottom: 4 },
    lessonContent: { color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 },
    loadWrap: { textAlign: 'center', padding: '80px 20px', color: '#64748b' }
};

export default function CourseDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [enrolled, setEnrolled] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const res = await API.get(`/courses/${id}`);
                setCourse(res.data);
                
                if (user) {
                    try {
                        const enrollRes = await API.get('/enroll/my-courses');
                        const isEnrolled = enrollRes.data.some(e => e.course?._id === id);
                        setEnrolled(isEnrolled);
                        
                        // If enrolled or admin/instructor, fetch lessons
                        if (isEnrolled || ['admin', 'instructor'].includes(user.role)) {
                            const lessonRes = await API.get(`/lessons/course/${id}`);
                            setLessons(lessonRes.data);
                        }
                    } catch (e) { console.error("Error fetching protected data", e); }
                }
            } catch (err) {
                console.error(err);
                alert('Failed to load course details');
            } finally {
                setLoading(false);
            }
        };
        fetchCourseData();
    }, [id, user]);

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            await API.post('/enroll', { courseId: id });
            setEnrolled(true);
            const lessonRes = await API.get(`/lessons/course/${id}`);
            setLessons(lessonRes.data);
            alert('Successfully enrolled!');
        } catch (err) {
            alert(err.response?.data?.message || 'Enrollment failed');
        }
    };

    if (loading) return <div style={S.loadWrap}>⏳ Loading course details...</div>;
    if (!course) return <div style={S.loadWrap}>Course not found</div>;

    return (
        <div style={S.page}>
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal</div>
                <button style={S.navBtn} onClick={() => navigate(-1)}>← Back</button>
            </nav>

            <div style={S.body}>
                <div style={S.hero}>
                    <h1 style={S.title}>{course.title}</h1>
                    <p style={S.desc}>{course.description}</p>
                    <div style={S.meta}>
                        <span>👨‍🏫 Instructor: {course.instructor?.name || 'Unknown'}</span>
                        <span>🏷 Category: {course.category || 'General'}</span>
                        <span>💰 {course.price === 0 ? 'Free' : `$${course.price}`}</span>
                    </div>
                    {enrolled ? (
                        <button style={S.enrolledBtn}>✓ Enrolled</button>
                    ) : (
                        <button style={S.enrollBtn} onClick={handleEnroll}>
                            {user ? 'Enroll Now' : 'Log in to Enroll'}
                        </button>
                    )}
                </div>

                {enrolled || (user && ['admin', 'instructor'].includes(user.role)) ? (
                    <div style={S.section}>
                        <h2 style={S.h2}>Course Content ({lessons.length} lessons)</h2>
                        {lessons.length === 0 ? (
                            <p style={{ color: '#64748b' }}>No lessons uploaded yet.</p>
                        ) : (
                            <ul style={S.lessonList}>
                                {lessons.map((lesson, idx) => (
                                    <li key={lesson._id} style={S.lessonItem}>
                                        <div style={S.lessonIcon}>{idx + 1}</div>
                                        <div>
                                            <div style={S.lessonTitle}>{lesson.title}</div>
                                            <div style={S.lessonContent}>{lesson.content}</div>
                                            {lesson.videoUrl && (
                                                <a href={lesson.videoUrl} target="_blank" rel="noreferrer" style={{ color: '#6366f1', fontSize: '0.85rem', textDecoration: 'none', display: 'inline-block', marginTop: 4 }}>
                                                    🎥 Watch Video
                                                </a>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ) : (
                    <div style={S.section}>
                        <h2 style={S.h2}>Course Content</h2>
                        <div style={{ padding: '30px', textAlign: 'center', background: '#f8fafc', borderRadius: 8, color: '#64748b' }}>
                            🔒 Enroll in this course to view the lessons.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
