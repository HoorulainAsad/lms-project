import { useNavigate } from 'react-router-dom';

const S = {
    page: { minHeight: '100vh', background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e3a5f 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', fontFamily: 'Inter, sans-serif' },
    badge: { background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.4)', borderRadius: 20, padding: '6px 16px', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 24 },
    h1: { fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, color: '#ffffff', textAlign: 'center', lineHeight: 1.2, marginBottom: 16 },
    accent: { color: '#818cf8' },
    sub: { color: '#94a3b8', fontSize: '1.1rem', textAlign: 'center', maxWidth: 520, lineHeight: 1.7, marginBottom: 40 },
    btnRow: { display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 60 },
    btnPrimary: { padding: '13px 32px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' },
    btnSuccess: { padding: '13px 32px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' },
    btnOutline: { padding: '13px 32px', background: 'transparent', color: '#e2e8f0', border: '1.5px solid rgba(226,232,240,0.3)', borderRadius: 8, fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', transition: 'border 0.2s, transform 0.15s' },
    statsRow: { display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center' },
    statBox: { textAlign: 'center' },
    statNum: { fontSize: '1.8rem', fontWeight: 700, color: '#ffffff' },
    statLabel: { fontSize: '0.8rem', color: '#94a3b8', marginTop: 4, letterSpacing: '0.05em', textTransform: 'uppercase' },
    divider: { width: 1, background: 'rgba(148,163,184,0.2)', height: 40, alignSelf: 'center' },
};

export default function Home() {
    const navigate = useNavigate();
    return (
        <div style={S.page}>
            <div style={S.badge}>Learning Management System</div>
            <h1 style={S.h1}>
                Learn Skills That <br />
                <span style={S.accent}>Shape Your Future</span>
            </h1>
            <p style={S.sub}>
                A complete platform to discover courses, track progress, and grow — for students, instructors, and admins.
            </p>
            <div style={S.btnRow}>
                <button style={S.btnPrimary} onClick={() => navigate('/login')}
                    onMouseEnter={e => e.target.style.background = '#4f46e5'}
                    onMouseLeave={e => e.target.style.background = '#6366f1'}>
                    Sign In
                </button>
                <button style={S.btnSuccess} onClick={() => navigate('/register')}
                    onMouseEnter={e => e.target.style.background = '#059669'}
                    onMouseLeave={e => e.target.style.background = '#10b981'}>
                    Get Started
                </button>
                <button style={S.btnOutline} onClick={() => navigate('/courses')}
                    onMouseEnter={e => { e.target.style.borderColor = '#6366f1'; e.target.style.color = '#a5b4fc'; }}
                    onMouseLeave={e => { e.target.style.borderColor = 'rgba(226,232,240,0.3)'; e.target.style.color = '#e2e8f0'; }}>
                    Browse Courses
                </button>
            </div>
            <div style={S.statsRow}>
                <div style={S.statBox}><div style={S.statNum}>100+</div><div style={S.statLabel}>Courses</div></div>
                <div style={S.divider} />
                <div style={S.statBox}><div style={S.statNum}>3</div><div style={S.statLabel}>User Roles</div></div>
                <div style={S.divider} />
                <div style={S.statBox}><div style={S.statNum}>Full Stack</div><div style={S.statLabel}>React + Node</div></div>
            </div>
        </div>
    );
}