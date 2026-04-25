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
    body: { maxWidth: 1100, margin: '0 auto', padding: '28px 20px' },
    pageTitle: { fontSize: '1.4rem', fontWeight: 700, color: '#1e293b', marginBottom: 20 },
    statGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 },
    statCard: (color) => ({ background: '#fff', borderRadius: 12, padding: '20px 22px', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', borderLeft: `4px solid ${color}` }),
    statNum: { fontSize: '2rem', fontWeight: 700, color: '#1e293b' },
    statLabel: { fontSize: '0.82rem', color: '#64748b', marginTop: 2 },
    section: { background: '#fff', borderRadius: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden', marginBottom: 24 },
    sectionHead: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#1e293b', fontSize: '0.95rem' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { padding: '10px 16px', background: '#f8fafc', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '1px solid #f1f5f9' },
    td: { padding: '12px 16px', fontSize: '0.9rem', color: '#334155', borderBottom: '1px solid #f8fafc' },
    badge: (role) => {
        const map = { admin: ['#ede9fe', '#7c3aed'], instructor: ['#dbeafe', '#2563eb'], student: ['#dcfce7', '#16a34a'] };
        const [bg, c] = map[role] || ['#f1f5f9', '#64748b'];
        return { background: bg, color: c, padding: '2px 10px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600 };
    },
    deleteBtn: { padding: '5px 12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' },
};

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const [users, setUsers] = useState([]);
    const [courses, setCourses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        API.get('/users').then(res => setUsers(res.data)).catch(() => {});
        API.get('/courses').then(res => setCourses(res.data)).catch(() => {});
    }, []);

    const deleteUser = async (id) => {
        if (!window.confirm('Delete this user?')) return;
        await API.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
    };

    const deleteCourse = async (id) => {
        if (!window.confirm('Delete this course?')) return;
        await API.delete(`/courses/${id}`);
        setCourses(courses.filter(c => c._id !== id));
    };

    return (
        <div style={S.page}>
            {/* Navbar */}
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal <span style={{ fontWeight: 400, color: '#94a3b8', fontSize: '0.85rem' }}>Admin</span></div>
                <div style={S.navRight}>
                    <span style={S.navUser}>👤 {user?.name}</span>
                    <button style={S.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>Logout</button>
                </div>
            </nav>

            <div style={S.body}>
                <h1 style={S.pageTitle}>Admin Dashboard</h1>

                {/* Reports & Analytics */}
                <div style={S.section}>
                    <div style={S.sectionHead}>Reports & Analytics</div>
                    <div style={{ padding: 20 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
                            <div style={{ padding: 20, background: '#f8fafc', borderRadius: 10, textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>📈</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>
                                    ${courses.reduce((sum, c) => sum + (c.price || 0), 0)}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>Total Catalog Value</div>
                            </div>
                            <div style={{ padding: 20, background: '#f8fafc', borderRadius: 10, textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>👨‍🎓</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>
                                    {Math.round((users.filter(u => u.role === 'student').length / Math.max(1, users.length)) * 100)}%
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>Student Ratio</div>
                            </div>
                            <div style={{ padding: 20, background: '#f8fafc', borderRadius: 10, textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>📚</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b' }}>
                                    {(courses.length / Math.max(1, users.filter(u => u.role === 'instructor').length)).toFixed(1)}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>Avg Courses / Instructor</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div style={S.statGrid}>
                    <div style={S.statCard('#6366f1')}>
                        <div style={S.statNum}>{users.length}</div>
                        <div style={S.statLabel}>Total Users</div>
                    </div>
                    <div style={S.statCard('#10b981')}>
                        <div style={S.statNum}>{courses.length}</div>
                        <div style={S.statLabel}>Total Courses</div>
                    </div>
                    <div style={S.statCard('#f59e0b')}>
                        <div style={S.statNum}>{users.filter(u => u.role === 'student').length}</div>
                        <div style={S.statLabel}>Students</div>
                    </div>
                    <div style={S.statCard('#3b82f6')}>
                        <div style={S.statNum}>{users.filter(u => u.role === 'instructor').length}</div>
                        <div style={S.statLabel}>Instructors</div>
                    </div>
                </div>

                {/* Users Table */}
                <div style={S.section}>
                    <div style={S.sectionHead}>All Users ({users.length})</div>
                    <table style={S.table}>
                        <thead>
                            <tr>
                                <th style={S.th}>Name</th>
                                <th style={S.th}>Email</th>
                                <th style={S.th}>Role</th>
                                <th style={S.th}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#94a3b8', padding: 28 }}>No users found</td></tr>
                            ) : users.map(u => (
                                <tr key={u._id}>
                                    <td style={S.td}><strong>{u.name}</strong></td>
                                    <td style={S.td}>{u.email}</td>
                                    <td style={S.td}><span style={S.badge(u.role)}>{u.role}</span></td>
                                    <td style={S.td}><button style={S.deleteBtn} onClick={() => deleteUser(u._id)}>Delete</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Courses Table */}
                <div style={S.section}>
                    <div style={S.sectionHead}>All Courses ({courses.length})</div>
                    <table style={S.table}>
                        <thead>
                            <tr>
                                <th style={S.th}>Title</th>
                                <th style={S.th}>Category</th>
                                <th style={S.th}>Price</th>
                                <th style={S.th}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.length === 0 ? (
                                <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#94a3b8', padding: 28 }}>No courses found</td></tr>
                            ) : courses.map(c => (
                                <tr key={c._id}>
                                    <td style={S.td}><strong>{c.title}</strong></td>
                                    <td style={S.td}>{c.category || '—'}</td>
                                    <td style={S.td}>{c.price === 0 ? <span style={{ color: '#10b981', fontWeight: 600 }}>Free</span> : `$${c.price}`}</td>
                                    <td style={S.td}><button style={S.deleteBtn} onClick={() => deleteCourse(c._id)}>Delete</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
