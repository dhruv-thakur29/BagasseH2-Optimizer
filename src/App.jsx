import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Leaf, Droplet, RefreshCw } from 'lucide-react';
import './App.css';

import NavBar from './components/NavBar';
import LoginPage from './components/LoginPage';
import MainDashboard from './components/MainDashboard';
import InputForm from './components/InputForm';
import ResultsDashboard from './components/ResultsDashboard';
import ByproductMarketplace from './components/ByproductMarketplace';
import DeploymentKanban from './components/DeploymentKanban';
import ReportsScreen from './components/ReportsScreen';
import HelpButton from './components/HelpButton';

function AppShell({ children, session, onLogout }) {
  const navigate = useNavigate();
  return (
    <>
      <header className="app-header">
        <div className="brand cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="brand-icon">
            <Leaf size={24} />
            <Droplet size={14} style={{ marginLeft: '-8px', marginTop: '12px' }} />
          </div>
          <div className="brand-text">
            <h1 className="brand-title">BagasseH2 Optimizer</h1>
            <span className="brand-tagline">From Waste to Watts — India's Green Hydrogen Engine</span>
          </div>
        </div>
      </header>
      <NavBar session={session} onLogout={onLogout} />
      <main className="main-content">
        {children}
      </main>
      <HelpButton />
    </>
  );
}

function ProtectedRoute({ session, children }) {
  if (!session) return <Navigate to="/login" replace />;
  return children;
}

const LOADING_MSGS = [
  'Analyzing feedstock composition...',
  'Running gasification model...',
  'Calculating ROI projections...',
  'Optimizing temperature bands...'
];

function App() {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bh2_session')); } catch { return null; }
  });
  const [simulationData, setSimulationData] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('bh2_session');
    setSession(null);
    setSimulationData(null);
  };

  // Listen for login from LoginPage (same tab)
  useEffect(() => {
    const interval = setInterval(() => {
      const saved = localStorage.getItem('bh2_session');
      if (saved && !session) {
        try { setSession(JSON.parse(saved)); } catch { }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [session]);

  const routes = [
    { path: '/dashboard', el: <MainDashboard simulationData={simulationData} session={session} /> },
    { path: '/simulate', el: <SimulateView simulationData={simulationData} setSimulationData={setSimulationData} isSimulating={isSimulating} setIsSimulating={setIsSimulating} /> },
    { path: '/marketplace', el: <ByproductMarketplace data={simulationData} /> },
    { path: '/deploy', el: <DeploymentKanban data={simulationData} /> },
    { path: '/reports', el: <ReportsScreen data={simulationData} /> }
  ];

  return (
    <div className="app-container">
      <Routes>
        <Route path="/login" element={session ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
        {routes.map(r => (
          <Route key={r.path} path={r.path} element={
            <ProtectedRoute session={session}>
              <AppShell session={session} onLogout={handleLogout}>{r.el}</AppShell>
            </ProtectedRoute>
          } />
        ))}
        <Route path="*" element={<Navigate to={session ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </div>
  );
}

function SimulateView({ simulationData, setSimulationData, isSimulating, setIsSimulating }) {
  const navigate = useNavigate();
  const [loadingMsg, setLoadingMsg] = useState(0);

  useEffect(() => {
    if (!isSimulating) return;
    const timer = setInterval(() => setLoadingMsg(p => (p + 1) % LOADING_MSGS.length), 1200);
    return () => clearInterval(timer);
  }, [isSimulating]);

  const handleRunSimulation = (data) => {
    setIsSimulating(true);
    setLoadingMsg(0);
    setTimeout(() => {
      setSimulationData(data);
      setIsSimulating(false);
    }, 4800);
  };

  if (isSimulating) {
    return (
      <div className="full-loader animate-fade-in">
        <RefreshCw size={48} className="spin-icon text-primary" />
        <h2 className="loading-text-cycle">{LOADING_MSGS[loadingMsg]}</h2>
        <div className="loading-dots"><span></span><span></span><span></span></div>
      </div>
    );
  }

  if (simulationData) {
    return <ResultsDashboard data={simulationData} onViewMarketplace={() => navigate('/marketplace')} />;
  }

  return <InputForm onRunSimulation={handleRunSimulation} />;
}

export default App;
