import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
    card: { background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.1)', padding: '40px 36px', width: '100%', maxWidth: 420 },
    logo: { textAlign: 'center', marginBottom: 28 },
    logoIcon: { fontSize: '2.2rem' },
    logoText: { display: 'block', fontWeight: 700, fontSize: '1.3rem', color: '#1e293b', marginTop: 6 },
    h2: { fontSize: '1.6rem', fontWeight: 700, color: '#1e293b', marginBottom: 6 },
    sub: { color: '#64748b', fontSize: '0.9rem', marginBottom: 28 },
    label: { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 },
    input: { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: '0.95rem', color: '#1e293b', outline: 'none', transition: 'border 0.2s', boxSizing: 'border-box', marginBottom: 18 },
    btn: { width: '100%', padding: '12px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' },
    footer: { textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: '#64748b' },
    link: { color: '#6366f1', fontWeight: 600, textDecoration: 'none' },
};

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await API.post('/auth/login', form);
            login(data.user, data.token);
            if (data.user.role === 'admin') navigate('/admin');
            else if (data.user.role === 'instructor') navigate('/instructor');
            else navigate('/student');
        } catch (err) {
            alert(err.response?.data?.message || 'Login failed');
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
                <h2 style={S.h2}>Welcome back</h2>
                <p style={S.sub}>Sign in to your account to continue</p>
                <form onSubmit={handleSubmit}>
                    <label style={S.label}>Email Address</label>
                    <input style={S.input} type="email" placeholder="you@example.com" required
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                        onChange={e => setForm({ ...form, email: e.target.value })} />
                    <label style={S.label}>Password</label>
                    <input style={S.input} type="password" placeholder="••••••••" required
                        onFocus={e => e.target.style.borderColor = '#6366f1'}
                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                        onChange={e => setForm({ ...form, password: e.target.value })} />
                    <button type="submit" style={{ ...S.btn, opacity: loading ? 0.7 : 1 }} disabled={loading}
                        onMouseEnter={e => e.target.style.background = '#4f46e5'}
                        onMouseLeave={e => e.target.style.background = '#6366f1'}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
                <p style={S.footer}>
                    Don't have an account?{' '}
                    <Link to="/register" style={S.link}>Create one</Link>
                </p>
                <p style={S.footer}>
                    <Link to="/" style={S.link}>← Back to Home</Link>
                </p>
            </div>
        </div>
    );
}