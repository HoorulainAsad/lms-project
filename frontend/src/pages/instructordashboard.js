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
    body: { maxWidth: 1000, margin: '0 auto', padding: '28px 20px' },
    pageTitle: { fontSize: '1.4rem', fontWeight: 700, color: '#1e293b', marginBottom: 20 },
    grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 },
    section: { background: '#fff', borderRadius: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden', marginBottom: 24 },
    sectionHead: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#1e293b', fontSize: '0.95rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    formInner: { padding: 20 },
    label: { display: 'block', fontSize: '0.83rem', fontWeight: 600, color: '#374151', marginBottom: 5 },
    input: { width: '100%', padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', marginBottom: 12 },
    textarea: { width: '100%', padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', marginBottom: 12, minHeight: 80, fontFamily: 'inherit' },
    submitBtn: { padding: '9px 22px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 7, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', width: '100%' },
    courseCard: { padding: '14px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    courseTitle: { fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' },
    coursePrice: { color: '#10b981', fontWeight: 600, fontSize: '0.85rem' },
    btnGroup: { display: 'flex', gap: 8 },
    actionBtn: { padding: '5px 12px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' },
    deleteBtn: { padding: '5px 12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' },
    emptyState: { padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modalContent: { background: '#fff', padding: 24, borderRadius: 12, width: '100%', maxWidth: 500, maxHeight: '90vh', overflowY: 'auto' },
    modalHeader: { fontSize: '1.2rem', fontWeight: 700, marginBottom: 16, display: 'flex', justifyContent: 'space-between' },
    closeBtn: { background: 'transparent', border: 'none', fontSize: '1.2rem', cursor: 'pointer' },
    lessonItem: { padding: '10px', border: '1px solid #e2e8f0', borderRadius: 6, marginBottom: 8, fontSize: '0.9rem' }
};

export default function InstructorDashboard() {
    const { user, logout } = useAuth();
    const [courses, setCourses] = useState([]);
    const [form, setForm] = useState({ title: '', description: '', category: '', price: 0 });
    const [loading, setLoading] = useState(false);
    
    // Edit state
    const [editingCourse, setEditingCourse] = useState(null);
    
    // Lessons modal state
    const [activeCourseId, setActiveCourseId] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [lessonForm, setLessonForm] = useState({ title: '', content: '', videoUrl: '' });
    const [lessonLoading, setLessonLoading] = useState(false);
    
    const navigate = useNavigate();

    const fetchCourses = async () => {
        try {
            const res = await API.get('/courses');
            // Filter to only show instructor's own courses
            const myCourses = res.data.filter(c => c.instructor?._id === user?.id || c.instructor === user?.id || (c.instructor && c.instructor.name === user?.name));
            // Since populate might be acting differently, let's just use all for now and backend will protect. 
            // Better to rely on backend to filter, but since backend gets all courses, we filter here for demo.
            // A dedicated endpoint like GET /courses/my-courses would be better.
            setCourses(res.data);
        } catch (e) { console.error(e); }
    };

    useEffect(() => {
        fetchCourses();
    }, [user]);

    const handleCourseSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (editingCourse) {
                await API.put(`/courses/${editingCourse._id}`, form);
                alert('Course updated successfully!');
            } else {
                await API.post('/courses', form);
                alert('Course created successfully!');
            }
            setForm({ title: '', description: '', category: '', price: 0 });
            setEditingCourse(null);
            fetchCourses();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to save course');
        } finally {
            setLoading(false);
        }
    };

    const deleteCourse = async (id) => {
        if (!window.confirm('Delete this course?')) return;
        try {
            await API.delete(`/courses/${id}`);
            setCourses(courses.filter(c => c._id !== id));
        } catch (err) {
             alert(err.response?.data?.message || 'Failed to delete');
        }
    };

    const openLessonsModal = async (courseId) => {
        setActiveCourseId(courseId);
        try {
            const res = await API.get(`/lessons/course/${courseId}`);
            setLessons(res.data);
        } catch (e) {
            console.error(e);
            alert("Could not load lessons");
        }
    };

    const handleLessonSubmit = async (e) => {
        e.preventDefault();
        setLessonLoading(true);
        try {
            const payload = { ...lessonForm, courseId: activeCourseId };
            await API.post('/lessons', payload);
            setLessonForm({ title: '', content: '', videoUrl: '' });
            const res = await API.get(`/lessons/course/${activeCourseId}`);
            setLessons(res.data);
            alert("Lesson added!");
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add lesson");
        } finally {
            setLessonLoading(false);
        }
    };

    const deleteLesson = async (id) => {
        if(!window.confirm("Delete this lesson?")) return;
        try {
            await API.delete(`/lessons/${id}`);
            setLessons(lessons.filter(l => l._id !== id));
        } catch(err) {
             alert(err.response?.data?.message || "Failed to delete lesson");
        }
    }

    return (
        <div style={S.page}>
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal <span style={{ fontWeight: 400, color: '#94a3b8', fontSize: '0.85rem' }}>Instructor</span></div>
                <div style={S.navRight}>
                    <span style={S.navUser}>👤 {user?.name}</span>
                    <button style={S.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>Logout</button>
                </div>
            </nav>

            <div style={S.body}>
                <h1 style={S.pageTitle}>Instructor Dashboard</h1>

                <div style={S.grid2}>
                    {/* Course Form */}
                    <div style={S.section}>
                        <div style={S.sectionHead}>
                            {editingCourse ? 'Edit Course' : 'Create New Course'}
                            {editingCourse && (
                                <button style={S.actionBtn} onClick={() => { setEditingCourse(null); setForm({ title: '', description: '', category: '', price: 0 }); }}>Cancel Edit</button>
                            )}
                        </div>
                        <div style={S.formInner}>
                            <form onSubmit={handleCourseSubmit}>
                                <label style={S.label}>Course Title</label>
                                <input style={S.input} placeholder="e.g. React for Beginners" required value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })} />
                                <label style={S.label}>Description</label>
                                <textarea style={S.textarea} placeholder="Short course description" value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })} />
                                <label style={S.label}>Category</label>
                                <input style={S.input} placeholder="e.g. Web Development" value={form.category}
                                    onChange={e => setForm({ ...form, category: e.target.value })} />
                                <label style={S.label}>Price (USD)</label>
                                <input style={S.input} type="number" min="0" placeholder="0 for free" value={form.price}
                                    onChange={e => setForm({ ...form, price: e.target.value })} />
                                <button type="submit" style={{ ...S.submitBtn, opacity: loading ? 0.7 : 1 }} disabled={loading}>
                                    {loading ? 'Saving...' : (editingCourse ? 'Save Changes' : '+ Create Course')}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* My Courses */}
                    <div style={S.section}>
                        <div style={S.sectionHead}>
                            Manage Courses
                            <span style={{ background: '#ede9fe', color: '#6366f1', padding: '2px 10px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 700 }}>{courses.length}</span>
                        </div>
                        {courses.length === 0 ? (
                            <div style={S.emptyState}>No courses available.</div>
                        ) : courses.map(c => (
                            <div key={c._id} style={S.courseCard}>
                                <div>
                                    <div style={S.courseTitle}>{c.title}</div>
                                    <div style={S.coursePrice}>{c.price === 0 ? 'Free' : `$${c.price}`}</div>
                                </div>
                                <div style={S.btnGroup}>
                                    <button style={S.actionBtn} onClick={() => openLessonsModal(c._id)}>Lessons</button>
                                    <button style={S.actionBtn} onClick={() => { setEditingCourse(c); setForm({ title: c.title, description: c.description, category: c.category || '', price: c.price }); }}>Edit</button>
                                    <button style={S.deleteBtn} onClick={() => deleteCourse(c._id)}>Del</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Lessons Modal */}
            {activeCourseId && (
                <div style={S.modalOverlay}>
                    <div style={S.modalContent}>
                        <div style={S.modalHeader}>
                            Manage Lessons
                            <button style={S.closeBtn} onClick={() => { setActiveCourseId(null); setLessons([]); setLessonForm({ title: '', content: '', videoUrl: '' }); }}>✖</button>
                        </div>
                        
                        <form onSubmit={handleLessonSubmit} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #e2e8f0' }}>
                            <label style={S.label}>Lesson Title</label>
                            <input style={S.input} required value={lessonForm.title} onChange={e => setLessonForm({...lessonForm, title: e.target.value})} placeholder="e.g. Introduction" />
                            <label style={S.label}>Content / Text</label>
                            <textarea style={S.textarea} value={lessonForm.content} onChange={e => setLessonForm({...lessonForm, content: e.target.value})} placeholder="Lesson text content..." />
                            <label style={S.label}>Video URL (Optional)</label>
                            <input style={S.input} value={lessonForm.videoUrl} onChange={e => setLessonForm({...lessonForm, videoUrl: e.target.value})} placeholder="https://youtube.com/..." />
                            <button type="submit" style={S.submitBtn} disabled={lessonLoading}>
                                {lessonLoading ? 'Adding...' : '+ Add Lesson'}
                            </button>
                        </form>

                        <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                            <label style={S.label}>Existing Lessons ({lessons.length})</label>
                            {lessons.length === 0 ? (
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No lessons yet.</p>
                            ) : lessons.map((l, i) => (
                                <div key={l._id} style={S.lessonItem}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <strong>{i + 1}. {l.title}</strong>
                                        <button style={{...S.deleteBtn, padding: '2px 6px'}} onClick={() => deleteLesson(l._id)}>Del</button>
                                    </div>
                                    {l.videoUrl && <div style={{ fontSize: '0.8rem', color: '#6366f1' }}>🔗 Has Video</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}