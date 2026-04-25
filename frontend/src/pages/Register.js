import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
    card: { background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.1)', padding: '40px 36px', width: '100%', maxWidth: 440 },
    logo: { textAlign: 'center', marginBottom: 28 },
    logoIcon: { fontSize: '2.2rem' },
    logoText: { display: 'block', fontWeight: 700, fontSize: '1.3rem', color: '#1e293b', marginTop: 6 },
    h2: { fontSize: '1.6rem', fontWeight: 700, color: '#1e293b', marginBottom: 6 },
    sub: { color: '#64748b', fontSize: '0.9rem', marginBottom: 28 },
    label: { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 },
    input: { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: '0.95rem', color: '#1e293b', outline: 'none', transition: 'border 0.2s', boxSizing: 'border-box', marginBottom: 18 },
    select: { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: '0.95rem', color: '#1e293b', outline: 'none', background: '#fff', boxSizing: 'border-box', marginBottom: 24, cursor: 'pointer' },
    roleRow: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 },
    roleBtn: (active) => ({ padding: '10px', border: `2px solid ${active ? '#6366f1' : '#e2e8f0'}`, borderRadius: 8, background: active ? '#ede9fe' : '#fff', color: active ? '#6366f1' : '#64748b', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.15s', textAlign: 'center' }),
    btn: { width: '100%', padding: '12px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' },
    footer: { textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: '#64748b' },
    link: { color: '#6366f1', fontWeight: 600, textDecoration: 'none' },
};

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post('/auth/register', form);
            alert('Account created! Please log in.');
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={S.page}>
            <div style={S.card}>
                <div style={S.logo}>
                    <span style={S.logoIcon}>🎓</span>
                    <span style={S.logoText}>LMS Portal</span>
                </div>
                <h2 style={S.h2}>Create your account</h2>
                <p style={S.sub}>Join thousands of learners and instructors</p>
                <form onSubmit={handleSubmit}>
                    <label style={S.label}>Full Name</label>
                    <input style={S.input} type="text" placeholder="John Doe" required
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                        onChange={e => setForm({ ...form, name: e.target.value })} />
                    <label style={S.label}>Email Address</label>
                    <input style={S.input} type="email" placeholder="you@example.com" required
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                        onChange={e => setForm({ ...form, email: e.target.value })} />
                    <label style={S.label}>Password</label>
                    <input style={S.input} type="password" placeholder="Min. 6 characters" required
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                        onChange={e => setForm({ ...form, password: e.target.value })} />
                    <label style={S.label}>I am a...</label>
                    <div style={S.roleRow}>
                        {[{ v: 'student', l: '🎒 Student' }, { v: 'instructor', l: '🏫 Instructor' }, { v: 'admin', l: '🛡 Admin' }].map(r => (
                            <button key={r.v} type="button" style={S.roleBtn(form.role === r.v)}
                                onClick={() => setForm({ ...form, role: r.v })}>
                                {r.l}
                            </button>
                        ))}
                    </div>
                    <button type="submit" style={{ ...S.btn, opacity: loading ? 0.7 : 1 }} disabled={loading}
                        onMouseEnter={e => e.target.style.background = '#059669'}
                        onMouseLeave={e => e.target.style.background = '#10b981'}>
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>
                <p style={S.footer}>
                    Already have an account?{' '}
                    <Link to="/login" style={S.link}>Sign in</Link>
                </p>
            </div>
        </div>
    );
}