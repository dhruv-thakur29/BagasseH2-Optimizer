import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Droplet, Mail, Lock, User, Factory, MapPin, ChevronRight, Eye, EyeOff } from 'lucide-react';
import './LoginPage.css';

function CountUp({ end, duration = 2000, prefix = '', suffix = '' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    useEffect(() => {
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [end, duration]);
    return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function LoginPage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('login');
    const [showPassword, setShowPassword] = useState(false);

    const [loginForm, setLoginForm] = useState({ email: '', password: '', remember: false });
    const [signupForm, setSignupForm] = useState({
        millName: '', contactPerson: '', email: '', password: '',
        location: 'Maharashtra', plan: 'professional'
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (!loginForm.email || !loginForm.password) return;
        const session = {
            millName: loginForm.email.split('@')[0].replace(/[^a-zA-Z ]/g, ' '),
            email: loginForm.email,
            loggedInAt: new Date().toISOString()
        };
        localStorage.setItem('bh2_session', JSON.stringify(session));
        navigate('/dashboard');
    };

    const handleSignup = (e) => {
        e.preventDefault();
        if (!signupForm.millName || !signupForm.email || !signupForm.password) return;
        const session = {
            millName: signupForm.millName,
            contactPerson: signupForm.contactPerson,
            email: signupForm.email,
            location: signupForm.location,
            plan: signupForm.plan,
            loggedInAt: new Date().toISOString()
        };
        localStorage.setItem('bh2_session', JSON.stringify(session));
        navigate('/dashboard');
    };

    const handleDemo = () => {
        const session = {
            millName: 'Green Mill Alpha',
            email: 'demo@bagasseh2.in',
            location: 'Maharashtra',
            plan: 'professional',
            isDemo: true,
            loggedInAt: new Date().toISOString()
        };
        localStorage.setItem('bh2_session', JSON.stringify(session));
        navigate('/dashboard');
    };

    return (
        <div className="login-page">
            {/* LEFT BRAND PANEL */}
            <div className="brand-panel">
                <div className="brand-panel-content">
                    <div className="brand-logo-area">
                        <div className="brand-icon-lg">
                            <Leaf size={40} />
                            <Droplet size={20} style={{ marginLeft: '-12px', marginTop: '18px' }} />
                        </div>
                        <h1>BagasseH2<br />Optimizer</h1>
                    </div>
                    <p className="brand-tagline-lg">From Waste to Watts — India's Green Hydrogen Engine</p>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <span className="hero-stat-value"><CountUp end={700} suffix="+" /></span>
                            <span className="hero-stat-label">Sugar Mills in India</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-value">₹<CountUp end={43} /> Cr/yr</span>
                            <span className="hero-stat-label">Revenue potential per mill</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-value"><CountUp end={5} /> MMT H₂</span>
                            <span className="hero-stat-label">India's NGHM Target by 2030</span>
                        </div>
                    </div>

                    <div className="brand-footer">
                        <span>Powered by Advanced Gasification Intelligence</span>
                    </div>
                </div>
            </div>

            {/* RIGHT AUTH PANEL */}
            <div className="auth-panel">
                <div className="auth-card">
                    <div className="auth-tabs">
                        <button className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>Login</button>
                        <button className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`} onClick={() => setActiveTab('signup')}>Sign Up</button>
                    </div>

                    {activeTab === 'login' ? (
                        <form className="auth-form" onSubmit={handleLogin}>
                            <div className="auth-input-group">
                                <Mail size={16} />
                                <input type="email" placeholder="Email address" value={loginForm.email}
                                    onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} required />
                            </div>
                            <div className="auth-input-group">
                                <Lock size={16} />
                                <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={loginForm.password}
                                    onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} required />
                                <button type="button" className="eye-toggle" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <div className="auth-options">
                                <label className="remember-me">
                                    <input type="checkbox" checked={loginForm.remember}
                                        onChange={e => setLoginForm({ ...loginForm, remember: e.target.checked })} />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-link" onClick={e => { e.preventDefault(); alert('Password reset email sent (mocked).') }}>Forgot password?</a>
                            </div>
                            <button type="submit" className="auth-submit-btn">Login <ChevronRight size={18} /></button>
                        </form>
                    ) : (
                        <form className="auth-form" onSubmit={handleSignup}>
                            <div className="auth-input-group">
                                <Factory size={16} />
                                <input type="text" placeholder="Mill Name" value={signupForm.millName}
                                    onChange={e => setSignupForm({ ...signupForm, millName: e.target.value })} required />
                            </div>
                            <div className="auth-input-group">
                                <User size={16} />
                                <input type="text" placeholder="Contact Person Name" value={signupForm.contactPerson}
                                    onChange={e => setSignupForm({ ...signupForm, contactPerson: e.target.value })} />
                            </div>
                            <div className="auth-input-group">
                                <Mail size={16} />
                                <input type="email" placeholder="Email" value={signupForm.email}
                                    onChange={e => setSignupForm({ ...signupForm, email: e.target.value })} required />
                            </div>
                            <div className="auth-input-group">
                                <Lock size={16} />
                                <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={signupForm.password}
                                    onChange={e => setSignupForm({ ...signupForm, password: e.target.value })} required />
                                <button type="button" className="eye-toggle" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <div className="auth-input-group">
                                <MapPin size={16} />
                                <select value={signupForm.location} onChange={e => setSignupForm({ ...signupForm, location: e.target.value })}>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="UP">Uttar Pradesh</option>
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Tamil Nadu">Tamil Nadu</option>
                                    <option value="Punjab">Punjab</option>
                                </select>
                            </div>
                            <div className="plan-selector">
                                <label>Select Plan</label>
                                <div className="plan-options">
                                    {['starter', 'professional', 'enterprise'].map(plan => (
                                        <button type="button" key={plan}
                                            className={`plan-option ${signupForm.plan === plan ? 'active' : ''}`}
                                            onClick={() => setSignupForm({ ...signupForm, plan })}>
                                            {plan.charAt(0).toUpperCase() + plan.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button type="submit" className="auth-submit-btn">Create Account <ChevronRight size={18} /></button>
                        </form>
                    )}

                    <div className="auth-divider"><span>or</span></div>
                    <button className="demo-btn" onClick={handleDemo}>
                        Continue as Demo →
                    </button>
                </div>
            </div>
        </div>
    );
}
