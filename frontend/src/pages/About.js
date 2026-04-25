import { useNavigate } from 'react-router-dom';

const S = {
    page: { minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Inter, sans-serif' },
    nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 },
    navBrand: { fontWeight: 700, fontSize: '1.1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 },
    navActions: { display: 'flex', gap: 10 },
    navBtn: (primary) => ({ padding: '7px 18px', background: primary ? '#6366f1' : 'transparent', color: primary ? '#fff' : '#64748b', border: primary ? 'none' : '1.5px solid #e2e8f0', borderRadius: 7, fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }),
    body: { maxWidth: 800, margin: '0 auto', padding: '60px 20px', textAlign: 'center' },
    h1: { fontSize: '2.5rem', fontWeight: 700, color: '#1e293b', marginBottom: 20 },
    p: { fontSize: '1.1rem', color: '#475569', lineHeight: 1.8, marginBottom: 30 },
    cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginTop: 40 },
    card: { background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center' },
    icon: { fontSize: '2rem', marginBottom: 12 },
    cardTitle: { fontWeight: 700, fontSize: '1.1rem', marginBottom: 8, color: '#1e293b' },
    cardDesc: { color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }
};

export default function About() {
    const navigate = useNavigate();
    return (
        <div style={S.page}>
            <nav style={S.nav}>
                <div style={S.navBrand}>🎓 LMS Portal</div>
                <div style={S.navActions}>
                    <button style={S.navBtn(false)} onClick={() => navigate('/')}>Home</button>
                    <button style={S.navBtn(false)} onClick={() => navigate('/courses')}>Courses</button>
                    <button style={S.navBtn(true)} onClick={() => navigate('/register')}>Get Started</button>
                </div>
            </nav>
            <div style={S.body}>
                <h1 style={S.h1}>About Us</h1>
                <p style={S.p}>
                    Welcome to LMS Portal, a cutting-edge Learning Management System designed to bridge the gap between passionate educators and eager learners. Our platform offers a seamless experience for course creation, enrollment, and progress tracking.
                </p>
                <div style={S.cardGrid}>
                    <div style={S.card}>
                        <div style={S.icon}>🎓</div>
                        <div style={S.cardTitle}>Learn Anywhere</div>
                        <div style={S.cardDesc}>Access hundreds of top-quality courses from expert instructors anytime, anywhere.</div>
                    </div>
                    <div style={S.card}>
                        <div style={S.icon}>👨‍🏫</div>
                        <div style={S.cardTitle}>Expert Teachers</div>
                        <div style={S.cardDesc}>Learn directly from industry professionals who are experts in their fields.</div>
                    </div>
                    <div style={S.card}>
                        <div style={S.icon}>🚀</div>
                        <div style={S.cardTitle}>Grow Your Career</div>
                        <div style={S.cardDesc}>Gain the skills you need to take your career to the next level.</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
