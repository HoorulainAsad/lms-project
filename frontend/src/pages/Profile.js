import { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' },
    nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
    navBrand: { fontWeight: 700, fontSize: '1.1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 },
    navBtn: { padding: '7px 18px', background: 'transparent', color: '#64748b', border: '1.5px solid #e2e8f0', borderRadius: 7, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' },
    body: { maxWidth: 600, margin: '0 auto', padding: '40px 20px' },
    card: { background: '#fff', borderRadius: 16, padding: '40px 32px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' },
    h1: { fontSize: '1.8rem', fontWeight: 700, color: '#1e293b', marginBottom: 24, textAlign: 'center' },
    label: { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 },
    input: { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: '0.95rem', color: '#1e293b', outline: 'none', transition: 'border 0.2s', boxSizing: 'border-box', marginBottom: 18 },
    readOnlyInput: { width: '100%', padding: '11px 14px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '0.95rem', color: '#94a3b8', background: '#f8fafc', boxSizing: 'border-box', marginBottom: 18, cursor: 'not-allowed' },
    btn: { width: '100%', padding: '12px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' },
};

export default function Profile() {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', password: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        setForm({ name: user.name, password: '' });
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const dataToUpdate = { name: form.name };
            if (form.password) dataToUpdate.password = form.password;
            
            const res = await API.put('/users/profile', dataToUpdate);
            // Update auth context with new user info
            const token = localStorage.getItem('token');
            login(res.data, token);
            alert('Profile updated successfully!');
            setForm(prev => ({ ...prev, password: '' }));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div style={S.page}>
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal</div>
                <button style={S.navBtn} onClick={() => navigate(-1)}>← Back</button>
            </nav>

            <div style={S.body}>
                <div style={S.card}>
                    <h1 style={S.h1}>My Profile</h1>
                    <form onSubmit={handleSubmit}>
                        <label style={S.label}>Role</label>
                        <input style={S.readOnlyInput} type="text" value={user.role.toUpperCase()} readOnly />
                        
                        <label style={S.label}>Email Address (Cannot be changed)</label>
                        <input style={S.readOnlyInput} type="email" value={user.email || 'Your Email'} readOnly />

                        <label style={S.label}>Full Name</label>
                        <input style={S.input} type="text" value={form.name} required
                            onFocus={e => e.target.style.borderColor = '#6366f1'}
                            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                            onChange={e => setForm({ ...form, name: e.target.value })} />

                        <label style={S.label}>New Password (leave blank to keep current)</label>
                        <input style={S.input} type="password" placeholder="••••••••" value={form.password}
                            onFocus={e => e.target.style.borderColor = '#6366f1'}
                            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                            onChange={e => setForm({ ...form, password: e.target.value })} />

                        <button type="submit" style={{ ...S.btn, opacity: loading ? 0.7 : 1 }} disabled={loading}
                            onMouseEnter={e => e.target.style.background = '#4f46e5'}
                            onMouseLeave={e => e.target.style.background = '#6366f1'}>
                            {loading ? 'Saving Changes...' : 'Save Profile'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
